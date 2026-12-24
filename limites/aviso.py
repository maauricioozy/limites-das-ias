"""Entrega um aviso do Claude Code ao painel, por uma mensagem entre janelas do próprio Windows.

O Claude Code abre este arquivo por um instante quando uma conversa começa, trabalha, espera ou termina.
Ele procura a janela do painel, entrega o nome do aviso, o número da conversa e a pasta dela, e sai.
Não usa rede, não grava nada e termina sempre sem erro, mesmo com o painel fechado.
"""

from __future__ import annotations

import ctypes
import json
import os
import sys
from ctypes import wintypes
from typing import Any, Optional

MARK = "limites-das-ias:"  # é por aqui que o painel reconhece os próprios ganchos no settings.json
WINDOW = "LimitesDasIAs.Central"
WM_COPYDATA = 0x004A
_SIGNATURE = 0x4C494D49  # "LIMI": outros programas também podem mandar mensagens deste tipo
_MAX_BYTES = 4096
_ABORT_IF_HUNG = 0x0002


class _CopyData(ctypes.Structure):
    _fields_ = [("dwData", ctypes.c_size_t), ("cbData", wintypes.DWORD), ("lpData", ctypes.c_void_p)]


def send(event: str, session: str, folder: str, window: str = WINDOW) -> bool:
    """Diz se havia um painel aberto para receber."""
    user32 = ctypes.WinDLL("user32")
    user32.FindWindowW.argtypes = [wintypes.LPCWSTR, wintypes.LPCWSTR]
    user32.FindWindowW.restype = wintypes.HWND
    user32.SendMessageTimeoutW.argtypes = [
        wintypes.HWND, wintypes.UINT, wintypes.WPARAM, ctypes.c_void_p, wintypes.UINT, wintypes.UINT, ctypes.c_void_p,
    ]
    target = user32.FindWindowW(window, None)
    if not target:
        return False
    text = json.dumps([event, session[:80], folder[-300:]]).encode("ascii")
    data = _CopyData(_SIGNATURE, len(text), ctypes.cast(ctypes.c_char_p(text), ctypes.c_void_p))
    done = ctypes.c_size_t()
    return bool(user32.SendMessageTimeoutW(
        target, WM_COPYDATA, 0, ctypes.byref(data), _ABORT_IF_HUNG, 2000, ctypes.byref(done)
    ))


def unpack(address: int) -> Optional[tuple[str, str, str]]:
    """No painel: (aviso, conversa, pasta), ou None quando a mensagem não é nossa."""
    data = _CopyData.from_address(address)
    if data.dwData != _SIGNATURE or not data.lpData or not 0 < data.cbData <= _MAX_BYTES:
        return None
    try:
        parts = json.loads(ctypes.string_at(data.lpData, data.cbData))
    except ValueError:
        return None
    if not isinstance(parts, list) or len(parts) != 3 or not all(isinstance(p, str) for p in parts):
        return None
    return parts[0], parts[1], parts[2]


def _which_session() -> tuple[str, str]:
    """O Claude Code põe o número e a pasta da conversa no ambiente. Se faltarem, eles vêm do texto do aviso."""
    session = os.environ.get("CLAUDE_CODE_SESSION_ID", "")
    if session:
        return session, os.environ.get("CLAUDE_PROJECT_DIR", "")
    notice: Any = json.loads(sys.stdin.buffer.read())
    return str(notice.get("session_id") or ""), str(notice.get("cwd") or "")


def main(args: list[str]) -> None:
    """Recebe o aviso com a marca do painel e, só nos testes, o nome de outra janela."""
    if args and args[0].startswith(MARK):
        session, folder = _which_session()
        if session:
            send(args[0][len(MARK):], session, folder, *args[1:2])


if __name__ == "__main__":
    try:
        main(sys.argv[1:])
    except Exception:
        pass  # o painel é acessório: nada que falhe aqui pode atrapalhar o Claude Code
