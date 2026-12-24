"""Demonstração: três cenas com números inventados. Não lê conta, credencial nem conversa nenhuma.

    python -m limites.demo [normal|baixo|avisos] [horário em ms]    mostra os dados da cena em JSON
"""

from __future__ import annotations

import json
import sys
import threading
from typing import Any, Callable, Optional

from .config_store import PROVIDER_IDS
from .providers import Emit, _make_window, now_ms, reading

SCENES = ("normal", "baixo", "avisos")
REEMIT_SECS = 60
_MIN = 60_000
_HOUR = 60 * _MIN
_DAY = 24 * _HOUR


def scene_readings(scene: str, now: Optional[int] = None) -> dict[str, dict[str, Any]]:
    """As leituras no mesmo formato das de verdade."""
    now = now_ms() if now is None else now

    def window(wid: str, label: str, left: int, resets_in: int, group: Optional[str] = None) -> dict[str, Any]:
        return _make_window(wid, label, (100 - left) / 100, now + resets_in, group=group)

    def claude(week: int, session: int) -> list[dict[str, Any]]:
        return [
            window("session", "Current session", session, 2 * _HOUR + 40 * _MIN),
            window("weekly_all", "Weekly (all models)", week, 3 * _DAY + 5 * _HOUR),
        ]

    def codex(week: int, hours: int) -> list[dict[str, Any]]:
        return [
            window("primary", "5h limit", hours, 3 * _HOUR + 10 * _MIN),
            window("secondary", "Weekly limit", week, 5 * _DAY + 3 * _HOUR),
        ]

    def antigravity(week: int, hours: int) -> list[dict[str, Any]]:
        gemini, other = "Gemini Models", "Claude and GPT models"
        return [
            window("Gemini Models Weekly Limit", "Weekly Limit", week, 6 * _DAY + 2 * _HOUR, gemini),
            window("Gemini Models 5-hour Limit", "5-hour Limit", hours, 4 * _HOUR + 5 * _MIN, gemini),
            window("3p Weekly Limit", "Weekly Limit", 64, 6 * _DAY + 2 * _HOUR, other),
        ]

    if scene == "baixo":
        spent = codex(0, 0)
        return {
            "claude": reading("ok", claude(12, 35), now),
            "codex": {
                **reading("ok", spent, now),
                "credits": {
                    "balance": 1840.0, "unlimited": False, "active": True, "spent": 126.0,
                    "since": now - 6 * _HOUR, "resets_at": spent[1]["resets_at"],
                },
            },
            "antigravity": reading("ok", antigravity(0, 0), now),
        }
    if scene == "avisos":
        return {
            "claude": reading("needsAuth", [], now - 5 * _HOUR, "missing"),
            "codex": reading("backoff", codex(46, 81), now - 25 * _MIN, "rate", now + 10 * _MIN),
            "antigravity": reading("stale", antigravity(88, 95), now - 40 * _MIN, "network"),
        }
    return {
        "claude": reading("ok", claude(72, 58), now),
        "codex": reading("ok", codex(46, 81), now),
        "antigravity": reading("ok", antigravity(88, 95), now),
    }


def scene_sessions() -> list[dict[str, str]]:
    return [
        {"id": "a1b2", "title": "loja-virtual · a1b2", "state": "attention"},
        {"id": "7c9e", "title": "Ateliê Kiwi · 7c9e", "state": "running"},
        {"id": "3f10", "title": "padaria-do-bairro · 3f10", "state": "done"},
    ]


class DemoProvider:
    """Tem a mesma cara dos leitores de verdade, então o resto do app não sabe a diferença."""

    def __init__(self, pid: str) -> None:
        self.event = pid
        self.snapshot: dict[str, Any] = reading()

    def get(self) -> dict[str, Any]:
        return dict(self.snapshot)

    def request_refresh(self) -> None:
        pass

    def request_hover_refresh(self) -> None:
        pass

    def start(self, _stop: threading.Event) -> None:
        pass


class Demo:
    def __init__(self, emit: Emit, scene: str = SCENES[0]) -> None:
        self._emit = emit
        self.scene = scene if scene in SCENES else SCENES[0]
        self.providers = {pid: DemoProvider(pid) for pid in PROVIDER_IDS}
        self._load()

    def _load(self) -> None:
        for pid, snapshot in scene_readings(self.scene).items():
            self.providers[pid].snapshot = snapshot

    def _publish(self) -> None:
        self._load()
        for pid, provider in self.providers.items():
            self._emit(pid, provider.get())

    def next_scene(self) -> None:
        """O botão "Atualizar agora" passa para a cena seguinte."""
        self.scene = SCENES[(SCENES.index(self.scene) + 1) % len(SCENES)]
        self._publish()

    def start(self, stop: threading.Event) -> None:
        def loop() -> None:
            while not stop.wait(REEMIT_SECS):
                self._publish()

        threading.Thread(target=loop, daemon=True, name="demonstracao").start()


def main(argv: list[str], write: Callable[[str], Any] = print) -> int:
    scene = argv[0] if argv else SCENES[0]
    if scene not in SCENES:
        write(f"Cenas: {', '.join(SCENES)}")
        return 2
    now = int(argv[1]) if len(argv) > 1 else None
    write(json.dumps({"readings": scene_readings(scene, now), "sessions": scene_sessions()}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
