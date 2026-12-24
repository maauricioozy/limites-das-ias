"""Conversas do Claude Code em andamento, pelos avisos dele ou pelo fim dos arquivos de conversa recentes."""

from __future__ import annotations

import json
import os
import threading
import time
from pathlib import Path
from typing import Any, Callable, Iterator, Optional

from .claude_hooks import WIRING
from .config_store import claude_home, clock_24h, resolved_lang
from .providers import now_ms, tail_text

ST_RUNNING = "running"
ST_ATTENTION = "attention"
ST_DONE = "done"
ST_IDLE = "idle"
_RANK = {ST_ATTENTION: 0, ST_RUNNING: 1, ST_DONE: 2, ST_IDLE: 3}

RUNNING_STALE_MS = 30 * 60 * 1000
DONE_STALE_MS = 24 * 3600 * 1000
IDLE_DROP_MS = 10 * 60 * 1000
HOOK_FRESH_MS = 5 * 60 * 1000
TRANSCRIPT_FRESH_MS = 10 * 60 * 1000
SCAN_EVERY_SECS = 5.0

EVENTS = {name for _, _, name in WIRING}


def session_title(cwd: str, sid: str) -> str:
    folders = [p for p in cwd.replace("\\", "/").split("/") if p]
    return f"{folders[-1] if folders else 'Claude Code'} · {sid[:4]}"


class StateStore:
    """Guarda, só na memória, o nome da pasta e o estado de cada sessão. Nada do que foi escrito nela."""

    def __init__(self) -> None:
        self._lock = threading.Lock()
        self._map: dict[str, dict[str, Any]] = {}

    def apply(self, event: str, sid: str, cwd: str = "", *, from_hook: bool = False) -> bool:
        """Devolve True quando algo que aparece na tela mudou."""
        now = now_ms()
        with self._lock:
            if event == "session_end":
                return self._map.pop(sid, None) is not None
            s = self._map.get(sid)
            is_new = s is None
            if s is None:
                s = self._map[sid] = {
                    "id": sid, "title": session_title(cwd, sid), "state": ST_IDLE, "cwd": cwd,
                    "started": now, "last_event": now, "last_hook": 0,
                }
            # O aviso do próprio Claude Code vale mais do que a dedução feita pela conversa.
            if not from_hook and s["last_hook"] and now - s["last_hook"] < HOOK_FRESH_MS:
                return False
            if from_hook:
                s["last_hook"] = now
            s["last_event"] = now
            before = (s["state"], s["title"])
            if cwd and not s["cwd"]:
                s.update(cwd=cwd, title=session_title(cwd, sid))
            if event == ST_RUNNING and s["state"] != ST_RUNNING:
                s["started"] = now
            if event in (ST_RUNNING, ST_ATTENTION, ST_DONE):
                s["state"] = event
            elif s["state"] != ST_RUNNING:
                s["state"] = ST_IDLE
            return is_new or (s["state"], s["title"]) != before

    def clear(self) -> None:
        with self._lock:
            self._map.clear()

    def sweep(self) -> bool:
        now = now_ms()
        with self._lock:
            before = [(k, s["state"]) for k, s in self._map.items()]
            for s in self._map.values():
                if s["state"] == ST_RUNNING and now - s["last_event"] > RUNNING_STALE_MS:
                    s["state"] = ST_IDLE
            limit = {ST_IDLE: IDLE_DROP_MS, ST_DONE: DONE_STALE_MS}
            self._map = {
                k: s for k, s in self._map.items()
                if now - s["last_event"] <= limit.get(s["state"], float("inf"))
            }
            return before != [(k, s["state"]) for k, s in self._map.items()]

    def snapshot(self, lang: str) -> dict[str, Any]:
        with self._lock:
            sessions = sorted(self._map.values(), key=lambda s: (_RANK[s["state"]], -s["started"]))
            rows = [{k: s[k] for k in ("id", "title", "state")} for s in sessions]
        return {
            "sessions": rows,
            "agg": rows[0]["state"] if rows else ST_IDLE,
            "lang_resolved": resolved_lang(lang),
            "clock_24h": clock_24h(),
        }


# ---------------- Conversas recentes ----------------


def transcript_state(text: str) -> tuple[str, str]:
    """(tipo do último passo, pasta) a partir do fim de uma conversa do Claude Code."""
    kind, cwd = "other", ""
    for line in reversed(text.splitlines()):
        try:
            v = json.loads(line)
        except ValueError:
            continue
        if not isinstance(v, dict):
            continue
        cwd = cwd or (v["cwd"] if isinstance(v.get("cwd"), str) else "")
        message = v.get("message") if isinstance(v.get("message"), dict) else {}
        content = message.get("content")
        if v.get("type") == "user":
            kind = "stopped" if "[request interrupted" in json.dumps(content).lower() else "user"
        elif v.get("type") == "assistant":
            blocks = content if isinstance(content, list) else []
            uses_tool = any(isinstance(b, dict) and b.get("type") == "tool_use" for b in blocks)
            kind = "tool" if uses_tool else "text"
        else:
            continue
        break
    return kind, cwd


def state_from_age(kind: str, age_ms: int) -> str:
    """Sem os ganchos, o tempo parado depois do último passo é a melhor pista do que está acontecendo."""
    after, limit = {
        "tool": (ST_ATTENTION, 20_000),
        "text": (ST_DONE, 2_500),
        "stopped": (ST_DONE, 2_500),
        "user": (ST_DONE, 75_000),
    }.get(kind, (ST_DONE, 20_000))
    return after if age_ms > limit else ST_RUNNING


def _transcripts() -> Iterator[tuple[Path, int]]:
    """Cada arquivo de conversa deste computador e quando ele mudou, em ms."""
    roots = [claude_home() / "projects"]
    if os.environ.get("APPDATA"):
        roots.append(Path(os.environ["APPDATA"]) / "Claude" / "local-agent-mode-sessions")
    for root in roots:
        for folder, subfolders, files in os.walk(root):
            subfolders[:] = [d for d in subfolders if d != "subagents"]
            for name in files:
                if name.endswith(".jsonl") and name != "audit.jsonl":
                    path = Path(folder) / name
                    try:
                        yield path, int(path.stat().st_mtime * 1000)
                    except OSError:
                        pass


def changed_since(moment_ms: int) -> bool:
    """Se houve conversa com o Claude depois daquele momento. Olha só a data dos arquivos, sem abrir nenhum."""
    return any(modified > moment_ms for _, modified in _transcripts())


class ActivityMonitor:
    def __init__(self, store: StateStore, enabled: Callable[[], bool], changed: Callable[[], None]) -> None:
        self.store = store
        self._enabled = enabled
        self._changed = changed
        self._tracks: dict[Path, tuple[int, str, str]] = {}  # arquivo: (alterado em, tipo, pasta)

    def scan(self) -> bool:
        now = now_ms()
        seen: dict[Path, tuple[int, str, str]] = {}
        changed = False
        for path, modified in _transcripts():
            age = max(0, now - modified)
            if age > TRANSCRIPT_FRESH_MS:
                continue
            track = self._tracks.get(path)
            if track is None or track[0] != modified:
                track = (modified, *transcript_state(tail_text(path)))
            seen[path] = track
            changed |= self.store.apply(state_from_age(track[1], age), path.stem, track[2])
        self._tracks = seen
        return changed

    def _loop(self, stop: threading.Event) -> None:
        last_scan = 0.0
        while not stop.wait(2.0):
            if not self._enabled():
                continue
            changed = self.store.sweep()
            if time.monotonic() - last_scan >= SCAN_EVERY_SECS:
                last_scan = time.monotonic()
                changed |= self.scan()
            if changed:
                self._changed()

    def start(self, stop: threading.Event) -> None:
        threading.Thread(target=self._loop, args=(stop,), daemon=True, name="sessoes").start()
