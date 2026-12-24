"""Ganchos opcionais do Claude Code: ele avisa o painel quando uma sessão começa, trabalha, espera ou termina.

Tudo fica no settings.json do Claude Code. As regras daqui para frente são três:
- nunca regravar um arquivo que não conseguimos ler por inteiro;
- só mexer nos ganchos marcados com o nome deste app;
- guardar uma cópia antes de cada mudança.
"""

from __future__ import annotations

import json
import sys
import time
from pathlib import Path
from typing import Any

from .aviso import MARK
from .config_store import APP_ID, APP_NAME, atomic_write_bytes, claude_home
from .providers import find_claude_cli, program_version

MIN_CLAUDE = (2, 1, 139)  # primeira versão que aceita a lista "args", sem passar por um terminal

# evento do Claude Code, se pede "matcher", nome do aviso
WIRING = (
    ("SessionStart", False, "session_start"),
    ("UserPromptSubmit", False, "running"),
    ("PostToolUse", True, "running"),
    ("Notification", False, "attention"),
    ("Stop", False, "done"),
    ("SessionEnd", False, "session_end"),
)


class HookError(Exception):
    """O texto é um código curto, traduzido na tela."""


def settings_path() -> Path:
    return claude_home() / "settings.json"


def handler(event: str) -> dict[str, Any]:
    """O Claude Code abre o aviso.py direto, sem passar por um terminal, e com `async` segue sem esperar por ele."""
    python = Path(sys.executable).with_name("pythonw.exe")
    notice = Path(__file__).with_name("aviso.py")
    return {
        "type": "command", "command": str(python), "args": ["-I", "-S", str(notice), f"{MARK}{event}"],
        "async": True, "timeout": 5,
    }


def _is_ours(hook: Any) -> bool:
    if not isinstance(hook, dict):
        return False
    args = hook.get("args")
    return any(MARK in str(part) for part in (hook.get("command"), *(args if isinstance(args, list) else ())))


def _read(path: Path) -> dict[str, Any]:
    try:
        raw = path.read_text(encoding="utf-8-sig")
    except FileNotFoundError:
        return {}
    except (OSError, UnicodeDecodeError):
        raise HookError("unreadable") from None
    if not raw.strip():
        return {}
    try:
        root = json.loads(raw)
    except ValueError:
        raise HookError("unreadable") from None
    if not isinstance(root, dict) or not isinstance(root.get("hooks", {}), dict):
        raise HookError("unreadable")
    return root


def _write(path: Path, root: dict[str, Any]) -> None:
    try:
        if path.exists():
            stamp = time.strftime("%Y%m%d-%H%M%S")
            path.with_name(f"settings.json.antes-{APP_ID}-{stamp}").write_bytes(path.read_bytes())
        atomic_write_bytes(path, (json.dumps(root, indent=2, ensure_ascii=False) + "\n").encode("utf-8"))
    except OSError:
        raise HookError("write") from None


def _without_ours(root: dict[str, Any]) -> tuple[dict[str, Any], int]:
    """Tira só os nossos, mesmo quando dividem a entrada com ganchos de outra pessoa ou programa."""
    removed = 0
    hooks: dict[str, Any] = {}
    for event, entries in root.get("hooks", {}).items():
        if not isinstance(entries, list):
            hooks[event] = entries
            continue
        kept = []
        for entry in entries:
            handlers = entry.get("hooks") if isinstance(entry, dict) else None
            if not isinstance(handlers, list) or not any(map(_is_ours, handlers)):
                kept.append(entry)
                continue
            others = [h for h in handlers if not _is_ours(h)]
            removed += len(handlers) - len(others)
            if others:
                kept.append({**entry, "hooks": others})
        if kept or not entries:
            hooks[event] = kept
    clean = {k: v for k, v in root.items() if k != "hooks"}
    if hooks or (not removed and "hooks" in root):
        clean["hooks"] = hooks
    return clean, removed


def status() -> str:
    """off, on ou outdated (instalados, mas por outra versão ou em outra pasta)."""
    try:
        root = _read(settings_path())
    except HookError:
        return "off"
    found = [
        (event, h)
        for event, entries in root.get("hooks", {}).items() if isinstance(entries, list)
        for entry in entries if isinstance(entry, dict) and isinstance(entry.get("hooks"), list)
        for h in entry["hooks"] if _is_ours(h)
    ]
    if not found:
        return "off"
    wanted = [(event, handler(name)) for event, _, name in WIRING]
    return "on" if len(found) == len(wanted) and all(pair in found for pair in wanted) else "outdated"


def install() -> None:
    cli = find_claude_cli()
    version = program_version(cli) if cli else ()  # sem resposta não há como comparar: segue em frente
    if version and version < MIN_CLAUDE:
        raise HookError("old-claude")
    path = settings_path()
    root, _ = _without_ours(_read(path))
    hooks = root.setdefault("hooks", {})
    for event, needs_matcher, name in WIRING:
        entries = hooks.setdefault(event, [])
        if not isinstance(entries, list):
            raise HookError("unreadable")
        entries.append({**({"matcher": "*"} if needs_matcher else {}), "hooks": [handler(name)]})
    _write(path, root)


def uninstall() -> int:
    path = settings_path()
    root, removed = _without_ours(_read(path))
    if removed:
        _write(path, root)
    return removed


def remove_from_command_line() -> int:
    """Usado pelo desinstalador. Devolve 0 quando não sobrou nenhum gancho nosso."""
    try:
        removed = uninstall()
    except HookError as exc:
        print(f"{APP_NAME}: não consegui mexer em {settings_path()} ({exc}). Apague os ganchos que têm \"{MARK}\".")
        return 1
    print(f"{APP_NAME}: {removed} ganchos retirados do Claude Code." if removed else f"{APP_NAME}: nenhum gancho instalado.")
    return 0
