"""Abrir junto com o Windows: um valor na chave Run do próprio usuário, sem administrador."""

from __future__ import annotations

import sys
import winreg
from pathlib import Path

VALUE = "LimitesDasIAs"
RUN_KEY = r"Software\Microsoft\Windows\CurrentVersion\Run"
# O Gerenciador de Tarefas guarda aqui se a pessoa desligou o programa por lá.
APPROVED_KEY = r"Software\Microsoft\Windows\CurrentVersion\Explorer\StartupApproved\Run"


def launch_command(entry: Path, python: str = "") -> str:
    """Sempre o pythonw, que abre sem janela preta."""
    exe = Path(python or sys.executable)
    return f'"{exe.with_name("pythonw.exe")}" -I -X utf8 "{entry}"'


def _read(key: str) -> object:
    try:
        with winreg.OpenKey(winreg.HKEY_CURRENT_USER, key) as handle:
            return winreg.QueryValueEx(handle, VALUE)[0]
    except OSError:
        return None


def _delete(key: str) -> None:
    try:
        with winreg.OpenKey(winreg.HKEY_CURRENT_USER, key, 0, winreg.KEY_SET_VALUE) as handle:
            winreg.DeleteValue(handle, VALUE)
    except OSError:
        pass


def is_enabled() -> bool:
    approved = _read(APPROVED_KEY)
    turned_off = isinstance(approved, bytes) and approved[:1] and approved[0] % 2 == 1
    return bool(_read(RUN_KEY)) and not turned_off


def set_enabled(on: bool, entry: Path) -> bool:
    _delete(APPROVED_KEY)
    if on:
        with winreg.CreateKeyEx(winreg.HKEY_CURRENT_USER, RUN_KEY, 0, winreg.KEY_SET_VALUE) as handle:
            winreg.SetValueEx(handle, VALUE, 0, winreg.REG_SZ, launch_command(entry))
    else:
        _delete(RUN_KEY)
    return is_enabled()
