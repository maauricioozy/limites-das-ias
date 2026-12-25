"""Leitura do saldo do Claude, do Codex e do Antigravity.

O painel não lê senha nem login e não faz nenhuma conexão por conta própria. Ele pergunta o saldo ao
programa oficial de cada empresa, que já está com a conta da pessoa, e lê a resposta:

    Claude       claude -p           o pedido get_usage: os limites do comando /usage, sem gastar nada
    Codex        codex app-server    o pedido account/rateLimits/read
    Antigravity  agy usage --json

Cada leitura vira um dicionário simples, igual para os três:

    status         ok, stale (número antigo), backoff (pausa pedida pelo servidor), error,
                   needsAuth (falta entrar na conta), absent (não instalado), none ou "" (ainda sem leitura)
    windows        janelas de uso: id, label, used (0 a 1), resets_at (ms), group, model...
    fetched_at     quando o número foi lido, em ms
    note           código curto do motivo, traduzido só na tela
    backoff_until  até quando não perguntar de novo, em ms
"""

from __future__ import annotations

import hashlib
import json
import os
import platform
import re
import subprocess
import threading
import time
import traceback
from dataclasses import dataclass, field
from datetime import datetime, timedelta, timezone
from decimal import Decimal, InvalidOperation
from pathlib import Path
from typing import Any, Callable, Iterator, Optional

from .config_store import (
    APP_ID, APP_NAME, APP_VERSION, FRESH_MS, applog, atomic_write_json, claude_home, codex_home, data_dir,
)
from .processo import HiddenProcess, run_hidden_job

MIN_VALID_RESET_MS = 946_684_800_000  # 01/01/2000: data anterior é campo vazio, não renovação
MAX_PAUSE_MS = 3_600_000
PROGRAM_CHECK_SECS = 30  # sem o programa, de quanto em quanto tempo conferir se ele já foi instalado
CLI_POLL_SECS = 240
CLI_FRESH_MS = 300_000
AG_USAGE_TIMEOUT_SECS = 240.0  # com o processador em 100%, a resposta chegou a levar 104 s
UNEXPECTED_PAUSE_SECS = 300

Emit = Callable[[str, Any], None]

_NEEDS_AUTH_RE = re.compile(
    r"authentication required|not logged in|login required|sign in|unauthenticated|401 unauthorized", re.I
)
_OLD_CLI_RE = re.compile(r"(unknown|unrecognized|unsupported|invalid) (command|flag|option|argument)", re.I)


def now_ms() -> int:
    return int(time.time() * 1000)


def reading(
    status: str = "", windows: Optional[list[dict[str, Any]]] = None, fetched_at: int = 0,
    note: str = "", backoff_until: int = 0,
) -> dict[str, Any]:
    return {
        "status": status, "windows": windows or [], "fetched_at": fetched_at,
        "note": note, "backoff_until": backoff_until,
    }


# ---------------- Datas e números ----------------


def parse_iso_ms(val: Any) -> Optional[int]:
    if not isinstance(val, str) or not val.strip():
        return None
    try:
        dt = datetime.fromisoformat(re.sub(r"[zZ]$", "+00:00", val.strip()))
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return max(0, int(dt.timestamp() * 1000))
    except (ValueError, OverflowError, OSError):
        return None


def _is_number(v: Any) -> bool:
    return isinstance(v, (int, float)) and not isinstance(v, bool) and v == v and abs(v) != float("inf")


def _secs_to_ms(s: Any) -> Optional[int]:
    return int(float(s) * 1000.0) if _is_number(s) and s >= 0 else None


# ---------------- Janelas de uso ----------------


def _make_window(
    wid: str, label: str, used: float, resets_at: Optional[int], *,
    group: Optional[str] = None, model: str = "", reset_unknown: bool = False,
) -> dict[str, Any]:
    return {
        "id": wid, "label": label, "used": max(0.0, min(1.0, float(used))), "resets_at": resets_at,
        "group": group, "model": model, "reset_unknown": bool(reset_unknown),
    }


def _load_persisted_snapshot(path: Path, valid_ms: int = 0) -> dict[str, Any]:
    """A última leitura gravada. Passado o prazo ela volta como antiga: serve de contexto, nunca de número atual."""
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        windows = [
            w for w in data.get("windows") or []
            if isinstance(w, dict) and isinstance(w.get("id"), str) and _is_number(w.get("used"))
        ]
        status, fetched = data.get("status"), int(data.get("fetched_at") or 0)
        pause = int(data.get("backoff_until") or 0)
        if not 0 < pause - now_ms() <= MAX_PAUSE_MS:  # já passou, ou o relógio do computador mudou
            pause = 0
        if status == "needsAuth":
            return reading("needsAuth", note="missing")
        if not windows:
            return reading(backoff_until=pause)
        if status == "ok" and 0 <= now_ms() - fetched < valid_ms:
            return reading("ok", windows, fetched, backoff_until=pause)
        return reading("stale", windows, fetched, "waiting", pause)
    except (OSError, ValueError, TypeError, AttributeError, OverflowError):
        return reading()


class _Provider:
    """Base dos três leitores: guarda a última leitura e avisa a tela quando ela muda."""

    event = ""
    filename = ""
    reopen_ms = 0  # até que idade a leitura gravada ainda vale como atual quando o painel reabre

    def __init__(self, emit: Emit) -> None:
        self._emit = emit
        self._lock = threading.Lock()
        self._wake = threading.Event()
        self.store_path = data_dir() / self.filename
        self.snapshot = _load_persisted_snapshot(self.store_path, self.reopen_ms)

    def get(self) -> dict[str, Any]:
        with self._lock:
            return dict(self.snapshot)

    def request_refresh(self) -> None:
        self._wake.set()

    def _publish(self, snap: dict[str, Any]) -> None:
        with self._lock:
            if snap == self.snapshot:
                return
            self.snapshot = snap
        try:
            atomic_write_json(self.store_path, snap)
        except OSError as exc:
            applog(f"{self.event}: gravação falhou: {exc}")
        self._emit(self.event, dict(snap))

    def _after_failure(self, note: str, backoff_until: int = 0) -> dict[str, Any]:
        """Uma falha não apaga o número que ainda vale. Passado o prazo, ele aparece como antigo."""
        last = self.get()
        if last["status"] == "ok" and last["windows"] and 0 <= now_ms() - last["fetched_at"] < FRESH_MS:
            return dict(last, backoff_until=backoff_until)
        status = "backoff" if backoff_until > now_ms() else "stale" if last["windows"] else "error"
        return reading(status, last["windows"], last["fetched_at"], note, backoff_until)

    def _sleep(self, seconds: float) -> None:
        self._wake.wait(seconds)
        self._wake.clear()

    def _loop(self, stop: threading.Event) -> None:
        raise NotImplementedError

    def _run(self, stop: threading.Event) -> None:
        """Um erro que ninguém previu vai para o registro e a leitura recomeça, em vez de parar calada."""
        while not stop.is_set():
            try:
                self._loop(stop)
            except Exception as exc:
                # Só o tipo e o lugar: a mensagem do erro pode trazer um pedaço da resposta.
                place = traceback.extract_tb(exc.__traceback__)[-1]
                applog(f"{self.event}: erro inesperado ({type(exc).__name__} em {place.name}, linha {place.lineno})")
                self._sleep(UNEXPECTED_PAUSE_SECS)

    def start(self, stop: threading.Event) -> None:
        threading.Thread(target=self._run, args=(stop,), daemon=True, name=self.event).start()


# ---------------- Programas instalados ----------------


def _path_candidates(*names: str) -> list[Path]:
    folders = [d for d in os.environ.get("PATH", "").split(os.pathsep) if d]
    return [Path(d) / n for d in folders for n in names]


def _first_file(candidates: list[Path]) -> Optional[Path]:
    for c in candidates:
        try:
            if c.is_file():
                return c
        except OSError:
            pass
    return None


def _env_dir(name: str, *fallback: str) -> Path:
    return Path(os.environ.get(name) or Path.home().joinpath(*fallback))


def _winget_files(package: str, *names: str) -> list[Path]:
    """Onde o winget põe programas de terminal. Um painel aberto antes da instalação ainda tem o PATH antigo."""
    root = _env_dir("LOCALAPPDATA", "AppData", "Local") / "Microsoft" / "WinGet"
    folders = [root / "Links"]
    try:
        folders += (root / "Packages").glob(f"{package}*")
    except OSError:
        pass
    return [folder / name for folder in folders for name in names]


def _workdir() -> str:
    """Os programas rodam na pasta de dados do painel, longe dos projetos da pessoa."""
    folder = data_dir()
    folder.mkdir(parents=True, exist_ok=True)
    return str(folder)


def _version(text: Any) -> tuple[int, ...]:
    m = re.search(r"\d+(?:\.\d+)+", text) if isinstance(text, str) else None
    return tuple(int(n) for n in m[0].split(".")) if m else ()


def program_version(cli: Path) -> tuple[int, ...]:
    """(2, 1, 357), ou vazio quando o programa não responde."""
    try:
        return _version(run_hidden_job([str(cli), "--version"], 15, cwd=_workdir())[1])
    except (OSError, subprocess.SubprocessError):
        return ()


# ---------------- Claude: a pergunta ----------------

_CLAUDE_OUTPUT = ("--output-format", "stream-json", "--verbose", "--no-session-persistence")
# Só os limites. O comando /usage monta também a lista do que mais gastou e, para isso, relê as conversas dos últimos
# 7 dias: para quem usa muito, são gigabytes a cada pergunta. O "skip_behaviors" dispensa a lista.
CLAUDE_LIMITS_ASK = ("-p", "--input-format", "stream-json", *_CLAUDE_OUTPUT)
CLAUDE_LIMITS_REQUEST = {
    "type": "control_request", "request_id": "limits", "request": {"subtype": "get_usage", "skip_behaviors": True},
}
# O Claude Code pode estar renovando o próprio login no meio da resposta: nunca encerrar antes disso.
CLAUDE_LIMITS_TIMEOUT_SECS = 120.0

# A Anthropic avisa que o pedido acima pode mudar. Se ele faltar, vale o relatório inteiro do comando /usage.
# Com o processador em 100%, ele chegou a levar 123 s, e mais ainda quando há muita conversa para reler.
CLAUDE_TIMEOUT_SECS = 240.0
_CLAUDE_ASK = ("-p", "/usage", *_CLAUDE_OUTPUT)
# Sem extensões, ferramentas nem os avisos de atividade que o próprio painel instala.
_CLAUDE_PLAIN = ("--safe-mode", "--tools", "")
_CLAUDE_PLAIN_OLD = ("--setting-sources", "", "--strict-mcp-config", "--tools", "")
_CLAUDE_REPORT_SINCE = (2, 1, 273)  # a partir daqui, relatório sem limites quer dizer conta sem plano

_CLAUDE_LABELS = {
    "session": "Current session",
    "weekly_all": "Weekly (all models)",
    "weekly_scoped": "Weekly (one model)",
}

_WEEKDAYS = ("mon", "tue", "wed", "thu", "fri", "sat", "sun")
_MONTHS = ("jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec")
# "3:45pm", "Mon 12:00am", "Dec 26, 12pm", "Jan 2, 2027, 12pm" e "Dec 1".
_CLAUDE_TIME_RE = re.compile(
    rf"(?:(?P<weekday>{'|'.join(_WEEKDAYS)})[a-z]*"
    rf"|(?P<month>{'|'.join(_MONTHS)})[a-z]*\.? (?P<day>\d{{1,2}})(?:, (?P<year>\d{{4}}))?)?"
    r",? ?(?:(?P<hour>1[0-2]|0?[1-9])(?::(?P<minute>[0-5]\d))? ?(?P<half>[ap])m)?",
    re.I,
)
_CLAUDE_ROW_RE = re.compile(
    r"^\s*Current (?P<span>session|week)(?: \((?P<scope>[^)]+)\))?: <?(?P<used>\d+(?:\.\d+)?)% used(?P<rest>.*)$",
    re.I | re.M,
)


def claude_label_for(kind: str) -> str:
    text = kind.replace("_", " ")
    return _CLAUDE_LABELS.get(kind) or (text[:1].upper() + text[1:]) or "Usage"


def _next_time(m: re.Match[str], now: int) -> Optional[int]:
    """A próxima vez que aquele dia e hora acontecem no relógio desta máquina."""
    today = datetime.fromtimestamp(now / 1000).replace(second=0, microsecond=0)
    if m["hour"]:
        at = today.replace(hour=int(m["hour"]) % 12 + 12 * (m["half"].lower() == "p"), minute=int(m["minute"] or 0))
    else:
        at = today.replace(hour=23, minute=59)  # veio só o dia: vale até o fim dele
    days: list[datetime] = []
    # O Claude Code pode repetir um número de até uma hora atrás. Um horário que acabou de passar é passado.
    earliest = now - 3_600_000
    if m["month"]:
        for year in (int(m["year"]),) if m["year"] else (today.year, today.year + 1):
            try:
                days.append(at.replace(year=year, month=_MONTHS.index(m["month"].lower()) + 1, day=int(m["day"])))
            except ValueError:
                pass  # 29 de fevereiro só existe em alguns anos
    elif m["weekday"]:
        ahead = (_WEEKDAYS.index(m["weekday"].lower()) - at.weekday()) % 7
        days = [at + timedelta(days=ahead), at + timedelta(days=ahead + 7)]
        earliest = now  # "Mon" lido numa segunda-feira é a segunda que vem
    elif m["hour"]:
        days = [at, at + timedelta(days=1)]
    return next((t for t in (int(d.timestamp() * 1000) for d in days) if t >= earliest), None)


def parse_claude_time(text: str, now: int) -> Optional[int]:
    m = _CLAUDE_TIME_RE.fullmatch(" ".join(text.split()))
    return _next_time(m, now) if m else None


def windows_from_claude_text(text: str, now: int) -> list[dict[str, Any]]:
    """Linhas como "Current week (all models): 31% used · resets Dec 26, 12pm (America/Sao_Paulo)"."""
    out: list[dict[str, Any]] = []
    for row in _CLAUDE_ROW_RE.finditer(text):
        scope = re.sub(r" only$", "", (row["scope"] or "").strip(), flags=re.I)
        if row["span"].lower() == "session":
            kind, model = "session", ""
        elif scope.lower() in ("", "all models"):
            kind, model = "weekly_all", ""
        else:
            kind, model = "weekly_scoped", scope
        reset = next((p.strip()[7:] for p in row["rest"].split("\u00b7") if p.strip().lower().startswith("resets ")), "")
        resets_at = parse_claude_time(re.sub(r"\s*\([^)]*\)\s*$", "", reset), now) if reset else None
        out.append(_make_window(
            kind, claude_label_for(kind), float(row["used"]) / 100.0, resets_at,
            model=model, reset_unknown=bool(reset) and resets_at is None,
        ))
    return out


def windows_from_claude_rows(rows: Any) -> list[dict[str, Any]]:
    """O mesmo relatório em campos, quando o Claude Code manda assim."""
    out: list[dict[str, Any]] = []
    for row in rows if isinstance(rows, list) else []:
        if not isinstance(row, dict) or not isinstance(row.get("kind"), str) or not _is_number(row.get("percent")):
            continue
        scope = row.get("scope") if isinstance(row.get("scope"), dict) else {}
        names = [v.get("display_name") for v in (scope.get("model"), scope.get("surface")) if isinstance(v, dict)]
        out.append(_make_window(
            row["kind"], claude_label_for(row["kind"]), row["percent"] / 100.0, parse_iso_ms(row.get("resets_at")),
            model=next((n for n in names if isinstance(n, str) and n), ""),
        ))
    return out


@dataclass
class ClaudeAnswer:
    windows: list[dict[str, Any]] = field(default_factory=list)
    note: str = ""  # por que não veio número
    paused_until: int = 0
    counted_at: int = 0  # quando o serviço contou o saldo; 0 é agora
    whole_report: bool = False
    up_to_date: bool = True  # falso: a falta de limites pode ser só porque este Claude Code é antigo


def _session_first(windows: list[dict[str, Any]]) -> list[dict[str, Any]]:
    return sorted(windows, key=lambda w: w["id"] != "session")


def read_claude_limits(out: str, now: int) -> Optional[ClaudeAnswer]:
    """Lê a resposta do pedido de limites. None: não veio resposta, ou este Claude Code não conhece o pedido."""
    replies = (m["response"] for m in _claude_messages(out, "control_response") if isinstance(m.get("response"), dict))
    reply = next(replies, {})
    data = reply.get("response")
    if reply.get("subtype") != "success" or not isinstance(data, dict) or "rate_limits" not in data:
        return None
    if data.get("rate_limits_available") is False:
        return ClaudeAnswer()
    limits = data["rate_limits"] if isinstance(data["rate_limits"], dict) else {}
    # Sem internet, o Claude Code repete o último número que guardou e não avisa. A idade dele só aparece aqui.
    detail = limits.get("seven_day_breakdown")
    counted_at = min(now, (parse_iso_ms(detail.get("as_of")) if isinstance(detail, dict) else None) or now)
    windows = windows_from_claude_rows(limits.get("limits"))
    if windows and now - counted_at < FRESH_MS:
        return ClaudeAnswer(_session_first(windows), counted_at=counted_at)
    return ClaudeAnswer(note="unavailable")


def read_claude_report(item: dict[str, Any], now: int) -> ClaudeAnswer:
    """Lê só as linhas de limite. O resto do relatório fala do uso da pessoa e é descartado aqui mesmo."""
    message = item.get("message") if isinstance(item.get("message"), dict) else {}
    blocks = message.get("content") if isinstance(message.get("content"), list) else []
    text = "\n".join(b["text"] for b in blocks if isinstance(b, dict) and isinstance(b.get("text"), str))
    text = re.split(r"^\s*What.s contributing", text, maxsplit=1, flags=re.I | re.M)[0]

    pause = re.search(r"rate limited until (.*)", text, re.I)
    if pause:
        m = _CLAUDE_TIME_RE.match(pause[1])
        until = (_next_time(m, now) if m else None) or now + 600_000
        return ClaudeAnswer(note="rate", paused_until=min(max(until, now + 60_000), now + MAX_PAUSE_MS))
    if re.search(r"last-known usage", text, re.I):  # número guardado de antes: não vale como leitura nova
        return ClaudeAnswer(note="unavailable")

    report = item.get("usage_report") if isinstance(item.get("usage_report"), dict) else None
    limits = report.get("rate_limits") if report else None
    windows = windows_from_claude_rows(limits.get("limits")) if isinstance(limits, dict) else []
    windows = windows or windows_from_claude_text(text, now)
    if windows:
        return ClaudeAnswer(_session_first(windows))
    # Há plano, mas o Claude Code não conseguiu os números agora.
    return ClaudeAnswer(note="unavailable" if report is not None or "your subscription" in text else "")


def _claude_messages(out: str, kind: str) -> Iterator[dict[str, Any]]:
    """As linhas da resposta que são deste tipo."""
    for line in out.split("\n"):
        try:
            item = json.loads(line)
        except ValueError:
            continue
        if isinstance(item, dict) and item.get("type") == kind:
            yield item


def is_claude_desktop_owned(path: Path) -> bool:
    """O claude.exe que vem dentro do aplicativo de computador é de uso dele. Vale o Claude Code instalado à parte."""
    s = str(path).lower().replace("/", "\\")
    return any(part in s for part in ("\\anthropicclaude\\", "\\claude\\claude-code\\", "\\windowsapps\\"))


def find_claude_cli() -> Optional[Path]:
    home = Path.home()
    candidates = [
        home / ".local" / "bin" / "claude.exe",
        _env_dir("APPDATA", "AppData", "Roaming") / "npm" / "claude.cmd",
        _env_dir("LOCALAPPDATA", "AppData", "Local") / "pnpm" / "claude.cmd",
        home / ".volta" / "bin" / "claude.exe",
        *_winget_files("Anthropic.ClaudeCode", "claude.exe"),
        *_path_candidates("claude.exe", "claude.cmd"),
    ]
    return _first_file([c for c in candidates if not is_claude_desktop_owned(c)])


def claude_env() -> dict[str, str]:
    """Sem chave de API e sem as marcas de uma conversa aberta: elas trocariam a conta consultada."""
    out = {"CLAUDECODE", "ANTHROPIC_API_KEY", "ANTHROPIC_AUTH_TOKEN"}
    return {
        k: v for k, v in os.environ.items()
        if k == "CLAUDE_CODE_GIT_BASH_PATH" or not (k in out or k.startswith("CLAUDE_CODE_"))
    }


def _run_claude(
    cli: Path, args: tuple[str, ...], timeout_s: float = CLAUDE_TIMEOUT_SECS, say: bytes = b""
) -> tuple[int, str, str]:
    return run_hidden_job([str(cli), *args], timeout_s, env=claude_env(), cwd=_workdir(), say=say)


def _claude_login_note(cli: Path, up_to_date: bool) -> str:
    """Relatório sem limite nenhum: falta entrar na conta, a conta não tem plano ou o programa é antigo."""
    try:
        code, out, _ = _run_claude(cli, ("auth", "status", "--json"), 30)
        status = json.loads(out)
        method = status.get("authMethod") if isinstance(status, dict) else None
    except (OSError, ValueError, subprocess.SubprocessError):
        return "unavailable"
    if code == 1 or method == "none":
        return "missing"
    if up_to_date or method in ("api_key", "api_key_helper", "third_party"):
        return "no-plan"
    return "update"


def ask_claude(cli: Path) -> ClaudeAnswer:
    """Pede ao Claude Code os limites do comando /usage. Não abre conversa e não gasta saldo."""
    request, late = json.dumps(CLAUDE_LIMITS_REQUEST).encode() + b"\n", False
    try:
        _, out, _ = _run_claude(cli, CLAUDE_LIMITS_ASK + _CLAUDE_PLAIN, CLAUDE_LIMITS_TIMEOUT_SECS, request)
    except subprocess.TimeoutExpired as exc:
        # A resposta pode ter saído inteira e o programa ter travado só na hora de fechar.
        late, out = True, (exc.output or b"").decode("utf-8", "replace")
    answer = read_claude_limits(out, now_ms()) or (ClaudeAnswer(note="timeout") if late else ask_claude_report(cli))
    if not answer.windows and not answer.note:
        answer.note = _claude_login_note(cli, answer.up_to_date)
    return answer


def ask_claude_report(cli: Path) -> ClaudeAnswer:
    """O caminho demorado: o relatório inteiro do comando /usage."""
    old = late = False
    try:
        code, out, err = _run_claude(cli, _CLAUDE_ASK + _CLAUDE_PLAIN)
        if code and _OLD_CLI_RE.search(err + out):
            old = True
            code, out, err = _run_claude(cli, _CLAUDE_ASK + _CLAUDE_PLAIN_OLD)
    except subprocess.TimeoutExpired as exc:
        late, code, out = True, 1, (exc.output or b"").decode("utf-8", "replace")
    item = next(_claude_messages(out, "assistant"), None)
    answer = read_claude_report(item, now_ms()) if item else ClaudeAnswer(note="cli" if code else "unavailable")
    if not answer.windows and (late or old):
        answer = ClaudeAnswer(note="timeout" if late else "update")
    versions = (_version(m.get("claude_code_version")) for m in _claude_messages(out, "system"))
    answer.up_to_date = next(versions, ()) >= _CLAUDE_REPORT_SINCE
    answer.whole_report = True
    return answer


# ---------------- Claude: a hora de perguntar ----------------

CLAUDE_MIN_GAP_MS = 60_000
CLAUDE_ACTIVE_MS = 300_000
CLAUDE_IDLE_MS = 600_000  # somado ao tempo máximo da resposta, cabe em FRESH_MS: o número não vence na tela


def claude_due(
    asked: int, forced: bool, paused_until: int, failures: int, resets: list[int],
    changed_since: Callable[[int], bool], now: int,
) -> int:
    """Quando fazer a próxima pergunta: a cada 5 min com o Claude em uso, a cada 10 parado e logo após uma renovação."""
    earliest = max(asked + CLAUDE_MIN_GAP_MS, paused_until)
    if forced:
        return earliest
    if failures:
        due = asked + min(CLAUDE_MIN_GAP_MS << min(failures - 1, 4), CLAUDE_IDLE_MS)
    else:
        due = asked + CLAUDE_ACTIVE_MS
        if due <= now and not changed_since(asked):
            due = asked + CLAUDE_IDLE_MS
        due = min([due, *(r + 5_000 for r in resets if r > asked)])
    return max(earliest, due)


class ClaudeProvider(_Provider):
    event = "claude"
    filename = "claude.json"
    reopen_ms = FRESH_MS

    def __init__(self, emit: Emit, changed_since: Callable[[int], bool] = lambda _moment: False) -> None:
        super().__init__(emit)
        self._changed_since = changed_since
        self._failures = 0
        self._whole_report = False
        self._force = threading.Event()
        self._force.set()
        # Reabrir o painel em seguida também respeita o intervalo mínimo entre duas perguntas.
        try:
            written = int(self.store_path.stat().st_mtime * 1000)
        except OSError:
            written = 0
        self._asked = written if written <= now_ms() else 0

    def request_refresh(self) -> None:
        self._force.set()
        super().request_refresh()

    def _ask(self, cli: Path) -> None:
        self._force.clear()
        try:
            answer = ask_claude(cli)
        except (OSError, subprocess.SubprocessError):
            answer = ClaudeAnswer(note="cli")
        self._asked = now_ms()
        if answer.whole_report and not self._whole_report:
            applog("claude: o pedido de limites não foi aceito; vale o relatório do /usage, que relê as conversas e demora")
        self._whole_report = answer.whole_report
        if answer.windows:
            self._failures = 0
            self._publish(reading("ok", answer.windows, answer.counted_at or self._asked))
            return
        self._failures += 1
        applog(f"claude: sem leitura ({answer.note})")
        if answer.note == "missing":
            self._publish(reading("needsAuth", note="missing"))
        else:
            self._publish(self._after_failure(answer.note, answer.paused_until))

    def _turn(self) -> float:
        """Pergunta, se já for hora, e devolve daqui a quantos segundos olhar de novo."""
        cli = find_claude_cli()
        if cli is None:
            # Quem só tem o aplicativo de computador vê o que falta. Quem não usa o Claude não vê nada.
            app = _env_dir("APPDATA", "AppData", "Roaming") / "Claude"
            uses_claude = claude_home().is_dir() or app.is_dir()
            self._publish(reading("error", note="install") if uses_claude else reading("absent"))
            self._force.set()
            return PROGRAM_CHECK_SECS
        snap, now = self.get(), now_ms()
        resets = [w["resets_at"] for w in snap["windows"] if w.get("resets_at")]
        due = claude_due(
            self._asked, self._force.is_set(), snap["backoff_until"], self._failures, resets, self._changed_since, now
        )
        if due <= now:
            self._ask(cli)
            return 1
        return max(1.0, min(30.0, (due - now) / 1000))

    def _loop(self, stop: threading.Event) -> None:
        self._emit(self.event, self.get())
        while not stop.is_set():
            self._sleep(self._turn())


# ---------------- Codex: a pergunta ----------------

CODEX_TIMEOUT_SECS = 40.0


class CodexError(Exception):
    """Leva o código curto do motivo."""


def find_codex() -> Optional[Path]:
    home = Path.home()
    local = _env_dir("LOCALAPPDATA", "AppData", "Local")
    candidates = [
        local / "Programs" / "OpenAI" / "Codex" / "bin" / "codex.exe",
        home / ".local" / "bin" / "codex.exe",
        _env_dir("APPDATA", "AppData", "Roaming") / "npm" / "codex.cmd",
        local / "pnpm" / "codex.cmd",
        home / ".volta" / "bin" / "codex.exe",
        *_winget_files("OpenAI.Codex", "codex.exe", "codex-x86_64-pc-windows-msvc.exe"),
        *_path_candidates("codex.exe", "codex.cmd"),
    ]
    # Um atalho da loja do Windows pode abrir o aplicativo de janela no lugar do programa de terminal.
    return _first_file([c for c in candidates if "\\windowsapps\\" not in str(c).lower()])


def _codex_error_note(error: Any) -> str:
    error = error if isinstance(error, dict) else {}
    text = str(error.get("message") or "")
    if _NEEDS_AUTH_RE.search(text):
        return "missing"
    if error.get("code") == -32601 or re.search(r"unknown variant|method not found", text, re.I):
        return "update"
    return "network" if "error sending request" in text else "unavailable"


def ask_codex(cli: Path) -> dict[str, Any]:
    """Pergunta os limites pela conversa documentada do codex app-server: uma mensagem JSON por linha."""
    program = HiddenProcess([str(cli), "app-server"], cwd=_workdir(), talk=True)
    talk_in, talk_out = program.popen.stdin, program.popen.stdout
    assert talk_in and talk_out
    late = threading.Event()

    def give_up() -> None:
        late.set()
        program.end()

    timer = threading.Timer(CODEX_TIMEOUT_SECS, give_up)
    timer.daemon = True
    timer.start()

    def say(message: dict[str, Any]) -> None:
        talk_in.write(json.dumps(message).encode() + b"\n")
        talk_in.flush()

    def answer(wanted: int) -> dict[str, Any]:
        for line in talk_out:
            try:
                item = json.loads(line)
            except ValueError:
                continue
            # Avisos e pedidos do programa passam no meio. A resposta é a que repete o número e não tem "method".
            if not isinstance(item, dict) or item.get("id") != wanted or "method" in item:
                continue
            if isinstance(item.get("result"), dict):
                return item["result"]
            raise CodexError(_codex_error_note(item.get("error")))
        raise EOFError

    try:
        client = {"name": APP_ID, "title": APP_NAME, "version": APP_VERSION}
        say({"method": "initialize", "id": 0, "params": {"clientInfo": client}})
        answer(0)
        say({"method": "initialized", "params": {}})
        say({"method": "account/rateLimits/read", "id": 1})
        return answer(1)
    except (EOFError, OSError, ValueError):  # o programa fechou no meio da conversa
        if late.is_set():
            raise CodexError("timeout") from None
        try:
            unknown_command = program.popen.wait(2) == 2
        except subprocess.TimeoutExpired:
            unknown_command = False
        raise CodexError("update" if unknown_command else "cli") from None
    finally:
        timer.cancel()
        program.finish()


def codex_label_for(minutes: Optional[float], wid: str) -> str:
    if minutes is not None and minutes > 0:
        if minutes < 60:
            return f"{int(minutes)}m limit"
        if minutes < 60 * 24:
            return f"{int(minutes / 60)}h limit"
        days = round(minutes / (60 * 24))
        return {7: "Weekly limit", 30: "Monthly limit"}.get(days, f"{days}d limit")
    return "Current session" if wid == "primary" else "Longer window"


def windows_from_codex_bucket(bucket: dict[str, Any]) -> list[dict[str, Any]]:
    out: list[dict[str, Any]] = []
    for wid in ("primary", "secondary"):
        w = bucket.get(wid)
        if isinstance(w, dict) and _is_number(w.get("usedPercent")):
            minutes = w["windowDurationMins"] if _is_number(w.get("windowDurationMins")) else None
            out.append(_make_window(
                wid, codex_label_for(minutes, wid), w["usedPercent"] / 100.0, _secs_to_ms(w.get("resetsAt"))
            ))
    return out


def _codex_bucket(result: dict[str, Any]) -> dict[str, Any]:
    """O limite geral do plano. Outros grupos, de um modelo só, não entram na conta do painel."""
    groups = result.get("rateLimitsByLimitId")
    main = groups.get("codex") if isinstance(groups, dict) else None
    main = main if isinstance(main, dict) else result.get("rateLimits")
    return main if isinstance(main, dict) else {}


def _codex_reached(result: dict[str, Any], bucket: dict[str, Any], windows: list[dict[str, Any]]) -> Optional[bool]:
    """Se o plano acabou: sim, não ou, quando os campos se contradizem, desconhecido."""
    allowed = result.get("ordinaryUsageAllowed")
    if bucket.get("rateLimitReachedType") or allowed is False:
        return True
    return False if allowed is True or all(w["used"] < 1 for w in windows) else None


# ---------------- Codex: os registros deste computador ----------------


def recent_codex_rollouts(limit: int = 10) -> list[Path]:
    """Os registros mais novos do Codex, olhando só as três últimas pastas de dia."""
    root = codex_home() / "sessions"

    def subfolders(folder: Path) -> list[Path]:
        try:
            return sorted((p for p in folder.iterdir() if p.is_dir()), reverse=True)
        except OSError:
            return []

    days: list[Path] = []
    for year in subfolders(root):
        for month in subfolders(year):
            days += subfolders(month)
            if len(days) >= 3:
                break
        if len(days) >= 3:
            break
    found: list[tuple[float, Path]] = []
    for day in days[:3]:
        try:
            found += [(p.stat().st_mtime, p) for p in day.glob("rollout-*.jsonl") if p.is_file()]
        except OSError:
            pass
    return [p for _, p in sorted(found, key=lambda x: x[0], reverse=True)[:limit]]


def tail_text(path: Path, max_bytes: int = 256 * 1024) -> str:
    try:
        with open(path, "rb") as f:
            size = f.seek(0, os.SEEK_END)
            f.seek(max(0, size - max_bytes))
            return f.read().decode("utf-8", "replace")
    except OSError:
        return ""


def snapshot_from_codex_rollout(text: str) -> Optional[tuple[list[dict[str, Any]], int]]:
    """O Codex anota o saldo no fim de cada resposta. Serve de reserva quando a consulta falha."""
    for line in reversed(text.splitlines()):
        if "rate_limits" not in line:
            continue
        try:
            v = json.loads(line)
        except ValueError:
            continue
        if not isinstance(v, dict):
            continue
        payload = v.get("payload") if isinstance(v.get("payload"), dict) else {}
        limits = v.get("rate_limits") if isinstance(v.get("rate_limits"), dict) else payload.get("rate_limits")
        if not isinstance(limits, dict):
            continue
        out = []
        for wid in ("primary", "secondary"):
            w = limits.get(wid)
            if not isinstance(w, dict) or not _is_number(w.get("used_percent")):
                continue
            resets = _secs_to_ms(w.get("resets_at"))
            if resets is None:
                delta = _secs_to_ms(w.get("resets_in_seconds"))
                resets = now_ms() + delta if delta is not None else None
            minutes = float(w["window_minutes"]) if _is_number(w.get("window_minutes")) else None
            out.append(_make_window(wid, codex_label_for(minutes, wid), w["used_percent"] / 100.0, resets))
        if out:
            return out, parse_iso_ms(v.get("timestamp")) or 0
    return None


# ---------------- Codex: créditos extras ----------------


def _credit_number(value: Any) -> Optional[Decimal]:
    """Zero é um saldo válido. Campo vazio ou ilegível não é zero: é desconhecido."""
    if isinstance(value, bool) or value is None:
        return None
    try:
        number = Decimal(str(value))
        return number if number.is_finite() and 0 <= number < 10**18 else None
    except (InvalidOperation, ValueError):
        return None


class CodexCredits:
    """Quanto dos créditos extras foi usado desde que o plano acabou, comparando leituras ao vivo."""

    def __init__(self, path: Path) -> None:
        self.path = path
        self.accounts: dict[str, dict[str, Any]] = {}
        self.last_account = ""
        try:
            saved = json.loads(path.read_text(encoding="utf-8"))
            if isinstance(saved, dict) and isinstance(saved.get("accounts"), dict):
                self.last_account = str(saved.get("last") or "")
                self.accounts = {
                    k: v for k, v in saved["accounts"].items()
                    if re.fullmatch("[0-9a-f]{64}", k) and isinstance(v, dict)
                }
        except (OSError, ValueError):
            pass

    @staticmethod
    def key(account: str) -> str:
        """O número da conta nunca vai para o disco, só este resumo dele."""
        return hashlib.sha256(f"{APP_ID}:credits:{account}".encode()).hexdigest()

    def _save(self, key: str, state: dict[str, Any], now: int) -> None:
        if self.last_account == key and self.accounts.get(key) == state:
            return
        self.last_account = key
        self.accounts = {k: v for k, v in self.accounts.items() if type(v.get("reset")) is int and v["reset"] > now}
        self.accounts[key] = state
        try:
            atomic_write_json(self.path, {"last": key, "accounts": self.accounts})
        except OSError:
            applog("codex: não foi possível salvar o histórico dos créditos")

    def in_use(self) -> bool:
        """Plano esgotado e créditos correndo: só a resposta do programa serve, o registro local não fala deles."""
        state = self.accounts.get(self.last_account, {})
        return state.get("last_balance") is not None and type(state.get("until")) is int and state["until"] > now_ms()

    def observe(
        self, account: str, raw: dict[str, Any], reached: Optional[bool], windows: list[dict[str, Any]], now: int
    ) -> Optional[dict[str, Any]]:
        unlimited = raw.get("unlimited") is True
        balance = None if unlimited else _credit_number(raw.get("balance"))
        relevant = [w for w in windows if w["used"] >= 1] or windows
        if any(w.get("resets_at") and w["resets_at"] <= now for w in relevant):
            return None
        reset = max((w.get("resets_at") or 0 for w in relevant), default=0)
        # Sem crédito nenhum, plano esgotado é só plano esgotado.
        active = reached is True and (unlimited or bool(balance))
        credit: dict[str, Any] = {
            "balance": float(balance) if balance is not None else None,
            "unlimited": unlimited, "active": active, "spent": None, "since": None, "resets_at": reset or None,
        }
        if not account:  # sem saber de quem é, mostra o saldo e não soma nada
            return credit
        key = self.key(account)
        previous = self.accounts.get(key, {})
        old_reset = previous.get("reset") if type(previous.get("reset")) is int else 0
        if not reset:  # há saldo, mas sem data não existe um ciclo seguro para somar
            self._save(key, previous, now)
            return credit
        # Um plano com janela de 5 h e de semana pode esgotar só a curta. A soma segue a semana,
        # mas nunca atravessa uma virada da janela curta.
        cycle = max((w.get("resets_at") or 0 for w in windows if w["label"] == "Weekly limit"), default=0)
        if cycle <= now:
            cycle = reset
        if old_reset > cycle + 90_000:
            return None
        if old_reset <= now or abs(old_reset - cycle) > 90_000:
            previous = {"reset": cycle}
        state = dict(previous)
        if type(state.get("until")) is not int or state["until"] <= now:
            state.pop("last_balance", None)
        if reached is False or unlimited:
            state.pop("last_balance", None)
        elif reached and balance is not None and (balance or state.get("last_balance") is not None):
            last = _credit_number(state.get("last_balance"))
            spent = _credit_number(previous.get("spent"))
            since = previous.get("since")
            if spent is None or type(since) is not int or not 0 < since <= now:
                since, spent, last = now, Decimal(0), None
            if last is not None and last > balance:
                spent += last - balance
            # Uma recarga vira a próxima referência, sem apagar o que já foi gasto.
            state.update(last_balance=str(balance), since=since, spent=str(spent), until=reset)
            credit.update(spent=float(spent), since=since, active=bool(balance or spent))
        self._save(key, state, now)
        return credit


class CodexProvider(_Provider):
    event = "codex"
    filename = "codex.json"

    def __init__(self, emit: Emit) -> None:
        super().__init__(emit)
        self.credits = CodexCredits(self.store_path.with_name("codex-creditos.json"))

    def _ask(self, cli: Path) -> dict[str, Any]:
        result, now = ask_codex(cli), now_ms()
        bucket = _codex_bucket(result)
        windows = windows_from_codex_bucket(bucket)
        account = result.get("accountId") if isinstance(result.get("accountId"), str) else ""
        raw = bucket.get("credits") if isinstance(bucket.get("credits"), dict) else {}
        credit = self.credits.observe(account, raw, _codex_reached(result, bucket, windows), windows, now)
        if credit is None:  # a resposta ainda fala de um ciclo que já virou
            raise CodexError("waiting")
        if not windows and credit["balance"] is None and not credit["unlimited"]:
            raise CodexError("unavailable")
        snap = dict(reading("ok", windows, now), credits=credit)
        early = result.get("rateLimitResetCredits")
        count = early.get("availableCount") if isinstance(early, dict) else None
        if _is_number(count) and count > 0:
            snap["early_resets"] = int(count)
        return snap

    def _from_records(self, note: str) -> Optional[dict[str, Any]]:
        """Reserva: o último saldo que o próprio Codex anotou nos registros de sessão."""
        if self.credits.in_use():
            return None
        last = self.get()
        for path in recent_codex_rollouts():
            found = snapshot_from_codex_rollout(tail_text(path))
            if found:
                windows, recorded = found
                if last["windows"] and recorded < last["fetched_at"]:
                    return None  # a última resposta do programa é mais nova que a anotação
                fresh = recorded > 0 and 0 <= now_ms() - recorded < FRESH_MS
                return reading("ok", windows, recorded) if fresh else reading("stale", windows, recorded, note)
        return None

    def read_once(self) -> dict[str, Any]:
        cli = find_codex()
        if cli is None and not (codex_home() / "sessions").is_dir():
            return reading("absent")
        note = "install"
        if cli:
            try:
                return self._ask(cli)
            except CodexError as exc:
                note = str(exc)
            except OSError:
                note = "cli"
            applog(f"codex: sem leitura ({note})")
        if note == "missing":
            return reading("needsAuth", note=note)
        return self._from_records(note) or self._after_failure(note)

    def _loop(self, stop: threading.Event) -> None:
        self._emit(self.event, self.get())
        while not stop.is_set():
            started = now_ms()
            snap = self.read_once()
            self._publish(snap)
            if snap["status"] == "absent":
                pause = PROGRAM_CHECK_SECS
            elif snap["fetched_at"] < started:  # falhou, ou veio do registro local
                pause = 120
            else:
                credits_on = snap.get("credits", {}).get("active")
                near_limit = credits_on or any(w["used"] >= 0.95 for w in snap["windows"])
                pause = 60 if near_limit else 300
            self._sleep(pause)


# ---------------- Antigravity ----------------

_ANSI_RE = re.compile(r"\x1b\[[0-?]*[ -/]*[@-~]|\x1b\][^\x07]*(?:\x07|\x1b\\)|\x1b[@-_]")
_NO_RESET = {"-", "\u2013", "\u2014", "none", "n/a", "na", "null", "never", "unlimited", "not started"}
_LIMIT_SUFFIXES = (
    " Weekly Limit", " Five Hour Limit", " 5-Hour Limit", " Hourly Limit", " Daily Limit", " Monthly Limit",
)


def sanitize_terminal_output(text: str) -> str:
    return _ANSI_RE.sub("", text).replace("\r\n", "\n").replace("\r", "\n")


def find_agy() -> Optional[Path]:
    return _first_file([
        _env_dir("LOCALAPPDATA", "AppData", "Local") / "agy" / "bin" / "agy.exe",
        *_winget_files("Google.AntigravityCLI", "agy.exe"),
        *_path_candidates("agy.exe"),
    ])


def _ag_lane_name(text: str) -> Optional[str]:
    low = text.lower()
    if "weekly" in low:
        return "Weekly Limit"
    return "5-hour Limit" if any(k in low for k in ("5h", "5-hour", "five hour", "hourly")) else None


def order_ag_lanes(windows: list[dict[str, Any]]) -> None:
    """Mantém os grupos na ordem em que vieram e, dentro de cada um, 5 horas antes da semana."""
    groups = list(dict.fromkeys(w.get("group") for w in windows))
    rank = {"5-hour Limit": 0, "Weekly Limit": 1, None: 2}
    windows.sort(key=lambda w: (groups.index(w.get("group")), rank[_ag_lane_name(str(w.get("id", "")))]))


_UNITS_MS = {
    **dict.fromkeys(("d", "day", "days"), 86_400_000),
    **dict.fromkeys(("h", "hr", "hrs", "hour", "hours"), 3_600_000),
    **dict.fromkeys(("m", "min", "mins", "minute", "minutes"), 60_000),
    **dict.fromkeys(("s", "sec", "secs", "second", "seconds"), 1_000),
}


def _parse_relative_ms(raw: str) -> Optional[int]:
    """Entende "resets in 2d 4h"."""
    text = re.sub(r"^(resets? in|in) ", "", raw.strip().lower())
    total = 0
    for token in re.split(r"[\s,]+", text):
        m = re.fullmatch(r"(\d+)([a-z]+)", token)
        if not m or m.group(2) not in _UNITS_MS:
            return None
        total += int(m.group(1)) * _UNITS_MS[m.group(2)]
    return total or None


def _parse_reset_field(raw: str, current_ms: int) -> tuple[Optional[int], bool]:
    """Devolve (horário da renovação, se o campo veio num formato que não entendemos)."""
    s = raw.strip()
    if not s or s.lower() in _NO_RESET:
        return None, False
    ms = parse_iso_ms(s)
    if ms is None:
        ms = parse_iso_ms(re.sub(r"\s+(utc|gmt)$", "+00:00", s, flags=re.I))
    if ms is None:
        # "2026-12-24 13:45 -0300": o fuso vem separado por espaço.
        ms = parse_iso_ms(re.sub(r"\s+([+-]\d{2}):?(\d{2})$", r"\1:\2", s))
    if ms is None and re.fullmatch(r"-?\d+", s):
        number = int(s)
        ms = number * 1000 if number < 100_000_000_000 else number
    if ms is None:
        delta = _parse_relative_ms(s)
        if delta is None:
            return None, True
        ms = max(0, current_ms) + delta
    return (ms, False) if ms > MIN_VALID_RESET_MS else (None, False)


def _build_ag_window(raw_label: str, remaining: str, reset: str, current_ms: int) -> dict[str, Any]:
    left = float(remaining.strip().rstrip("%").strip())
    if not 0.0 <= left <= 100.0:
        raise ValueError("percentual fora de 0 a 100")
    label = re.sub(r" remaining$", "", " ".join(raw_label.split()), flags=re.I)
    if not label:
        raise ValueError("limite sem nome")
    resets_at, reset_unknown = _parse_reset_field(reset, current_ms)
    suffix = next((s for s in _LIMIT_SUFFIXES if label.endswith(s)), None)
    group = label[: -len(suffix)] if suffix else None
    lane = _ag_lane_name(label) if group else None
    return _make_window(
        label, lane or label, (100.0 - left) / 100.0, resets_at, group=group, reset_unknown=reset_unknown
    )


def _agy_json_report(text: str, current_ms: int) -> list[dict[str, Any]]:
    """Resposta de `agy usage --json`. Só vale um relatório completo: meia resposta não vira número."""
    try:
        report = json.loads(text)
        if report.get("status") != "SUCCESS" or report["command"]["name"] != "usage":
            raise ValueError("resposta sem relatório")
        windows = []
        for group in report["command"]["data"]["groups"]:
            for bucket in group["buckets"]:
                left = bucket["remaining_fraction"]
                if not _is_number(left) or not 0 <= left <= 1:
                    raise ValueError("fração inválida")
                name = f"{group['name'].strip()} {bucket['name'].strip()}"
                windows.append(_build_ag_window(name, str(left * 100), bucket.get("reset_time") or "", current_ms))
        if not windows:
            raise ValueError("relatório vazio")
    except (AttributeError, KeyError, TypeError, ValueError):
        raise ValueError("needsAuth" if _NEEDS_AUTH_RE.search(text) else "invalid") from None
    order_ag_lanes(windows)
    return windows


def parse_agy_quota(text: str, current_ms: Optional[int] = None) -> list[dict[str, Any]]:
    now = now_ms() if current_ms is None else current_ms
    if text.lstrip().startswith("{"):
        return _agy_json_report(text, now)
    # Versões antigas do programa: uma linha por limite, com colunas ou em texto corrido.
    out: list[dict[str, Any]] = []
    for line in sanitize_terminal_output(text).splitlines():
        columns = [c.strip() for c in line.split("\t")]
        if len(columns) >= 3 and columns[2].endswith("%"):
            parts = (f"{columns[0]} {columns[1]}", columns[2], columns[3] if len(columns) > 3 else "")
        else:
            m = re.match(r"\s*(.*limit remaining)\W+([\d.]+)\s*%(.*)$", line, re.I)
            if not m:
                continue
            parts = m.groups()
        try:
            out.append(_build_ag_window(*parts, now))
        except ValueError as exc:
            applog(f"antigravity: linha ignorada ({exc})")
    if not out:
        raise ValueError("needsAuth" if _NEEDS_AUTH_RE.search(text) else "invalid")
    order_ag_lanes(out)
    return out


def _read_ag_usage(agy: Path) -> list[dict[str, Any]]:
    try:
        code, out, err = run_hidden_job([str(agy), "usage", "--json"], AG_USAGE_TIMEOUT_SECS)
    except subprocess.TimeoutExpired as exc:
        # Pode acontecer de o relatório sair inteiro e o programa travar só ao fechar.
        if exc.stdout:
            try:
                raw = exc.stdout.decode("utf-8") if isinstance(exc.stdout, bytes) else exc.stdout
                return _agy_json_report(raw, now_ms())
            except ValueError:
                pass
        raise
    if code and _OLD_CLI_RE.search(err + out):
        code, out, err = run_hidden_job([str(agy), "--print", "/usage"], AG_USAGE_TIMEOUT_SECS)
    if code:
        raise ValueError("needsAuth" if _NEEDS_AUTH_RE.search(err + out) else "cli")
    return parse_agy_quota(out if out.strip() else err)


class AntigravityProvider(_Provider):
    event = "antigravity"
    filename = "antigravity.json"
    reopen_ms = CLI_FRESH_MS

    def __init__(self, emit: Emit) -> None:
        super().__init__(emit)
        self._force = threading.Event()

    def request_refresh(self) -> None:
        self._force.set()
        super().request_refresh()

    def request_hover_refresh(self) -> None:
        """Passar o mouse só pergunta de novo se o número já estiver velho."""
        self._wake.set()

    def read_cli_once(self) -> dict[str, Any]:
        agy = find_agy()
        if not agy:
            return reading("absent")
        try:
            return reading("ok", _read_ag_usage(agy), now_ms())
        except ValueError as exc:
            note = str(exc)
            if note == "needsAuth":
                return reading("needsAuth", note="missing")
        except subprocess.TimeoutExpired:
            note = "timeout"
        except OSError:
            note = "cli"
        applog(f"antigravity: sem leitura ({note})")
        return self._after_failure(note)

    def _loop(self, stop: threading.Event) -> None:
        self._emit(self.event, self.get())
        failures = 0
        next_attempt = 0.0
        while not stop.is_set():
            forced = self._force.is_set()
            self._force.clear()
            snap = self.get()
            fresh = snap["status"] == "ok" and 0 <= now_ms() - snap["fetched_at"] < CLI_FRESH_MS
            if forced or (not fresh and time.monotonic() >= next_attempt):
                result = self.read_cli_once()
                self._publish(result)
                if result["fetched_at"] > snap["fetched_at"]:  # depois de uma falha, o número que volta é o mesmo de antes
                    failures, wait = 0, CLI_POLL_SECS
                else:
                    failures = min(failures + 1, 3)
                    wait = min(60 << (failures - 1), CLI_POLL_SECS)
                next_attempt = time.monotonic() + wait
            self._sleep(60)


def diagnosis() -> str:
    """Para acompanhar um relato de defeito: o que foi encontrado, sem conta, saldo nem pasta pessoal."""
    def found(command: str, cli: Optional[Path], ask_version: bool) -> str:
        if cli is None:
            return f"programa {command} não encontrado"
        version = ".".join(map(str, program_version(cli))) if ask_version else ""
        return f"programa {command} {version or 'encontrado'}"

    return "\n".join([
        f"{APP_NAME} {APP_VERSION}, Python {platform.python_version()}, Windows {platform.version()}",
        f"Claude: {found('claude', find_claude_cli(), True)}",
        f"Codex: {found('codex', find_codex(), True)}",
        f"Antigravity: {found('agy', find_agy(), False)}",
    ])
