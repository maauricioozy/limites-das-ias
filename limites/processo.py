"""Programas chamados sem janela, com fim garantido.

O painel pergunta o saldo aos programas oficiais. Cada um roda dentro de um grupo do Windows ("job")
que se fecha junto com ele: se o programa travar, some com tudo que tiver aberto. Todos começam com
prioridade abaixo do normal, para a pergunta ceder a vez ao jogo ou ao programa que estiver em uso.
Quem não termina em poucos segundos passa à prioridade normal: com o processador cheio, um programa
abaixo do normal quase não recebe a vez, e a pergunta estourava o tempo sem resposta.
"""

from __future__ import annotations

import ctypes
import subprocess
import threading
from ctypes import wintypes
from typing import Optional


class _BasicLimits(ctypes.Structure):
    _fields_ = [
        ("PerProcessUserTimeLimit", ctypes.c_int64),
        ("PerJobUserTimeLimit", ctypes.c_int64),
        ("LimitFlags", wintypes.DWORD),
        ("MinimumWorkingSetSize", ctypes.c_size_t),
        ("MaximumWorkingSetSize", ctypes.c_size_t),
        ("ActiveProcessLimit", wintypes.DWORD),
        ("Affinity", ctypes.c_size_t),
        ("PriorityClass", wintypes.DWORD),
        ("SchedulingClass", wintypes.DWORD),
    ]


class _ExtendedLimits(ctypes.Structure):
    _fields_ = [
        ("BasicLimitInformation", _BasicLimits),
        ("IoInfo", ctypes.c_uint64 * 6),
        ("ProcessMemoryLimit", ctypes.c_size_t),
        ("JobMemoryLimit", ctypes.c_size_t),
        ("PeakProcessMemoryUsed", ctypes.c_size_t),
        ("PeakJobMemoryUsed", ctypes.c_size_t),
    ]


_kernel32 = ctypes.WinDLL("kernel32", use_last_error=True)
_kernel32.CreateJobObjectW.argtypes = [ctypes.c_void_p, wintypes.LPCWSTR]
_kernel32.CreateJobObjectW.restype = wintypes.HANDLE
_kernel32.SetInformationJobObject.argtypes = [wintypes.HANDLE, ctypes.c_int, ctypes.c_void_p, wintypes.DWORD]
_kernel32.SetInformationJobObject.restype = wintypes.BOOL
_kernel32.AssignProcessToJobObject.argtypes = [wintypes.HANDLE, wintypes.HANDLE]
_kernel32.AssignProcessToJobObject.restype = wintypes.BOOL
_kernel32.CloseHandle.argtypes = [wintypes.HANDLE]
_kernel32.CloseHandle.restype = wintypes.BOOL

CREATE_NO_WINDOW = 0x0800_0000
BELOW_NORMAL_PRIORITY = 0x0000_4000  # o que o programa abrir herda a mesma prioridade
NORMAL_PRIORITY = 0x0000_0020
YIELD_SECS = 10.0  # por quanto tempo o programa cede a vez antes de passar à prioridade normal
_KILL_ON_JOB_CLOSE = 0x0000_2000
_ONE_PRIORITY_FOR_ALL = 0x0000_0020
_EXTENDED_LIMIT_CLASS = 9


def _kill_on_close_job() -> Optional[int]:
    job = _kernel32.CreateJobObjectW(None, None)
    if not job:
        return None
    info = _ExtendedLimits()
    info.BasicLimitInformation.LimitFlags = _KILL_ON_JOB_CLOSE
    if _kernel32.SetInformationJobObject(job, _EXTENDED_LIMIT_CLASS, ctypes.byref(info), ctypes.sizeof(info)):
        return job
    _kernel32.CloseHandle(job)
    return None


class HiddenProcess:
    """Um programa sem janela. Com talk=True, a entrada dele fica aberta para uma conversa."""

    def __init__(
        self, args: list[str], env: Optional[dict[str, str]] = None, cwd: Optional[str] = None, *, talk: bool = False
    ) -> None:
        self._lock = threading.Lock()
        self._job = _kill_on_close_job()
        try:
            # O caminho vai sempre entre aspas: sem elas, um .cmd em uma pasta com "&" no nome se perde.
            line = f'"{args[0]}" {subprocess.list2cmdline(args[1:])}'
            self.popen = subprocess.Popen(
                line, env=env, cwd=cwd, creationflags=CREATE_NO_WINDOW | BELOW_NORMAL_PRIORITY,
                stdout=subprocess.PIPE,
                stdin=subprocess.PIPE if talk else subprocess.DEVNULL,
                stderr=subprocess.DEVNULL if talk else subprocess.PIPE,
            )
        except OSError:
            self._close_job()
            raise
        if self._job:
            _kernel32.AssignProcessToJobObject(self._job, int(self.popen._handle))  # type: ignore[attr-defined]
        self._patience = threading.Timer(YIELD_SECS, self._stop_yielding)
        self._patience.daemon = True
        self._patience.start()

    def _stop_yielding(self) -> None:
        """Passa o programa, e tudo que ele abriu, à prioridade normal."""
        info = _ExtendedLimits()
        info.BasicLimitInformation.LimitFlags = _KILL_ON_JOB_CLOSE | _ONE_PRIORITY_FOR_ALL
        info.BasicLimitInformation.PriorityClass = NORMAL_PRIORITY
        with self._lock:
            if self._job:
                _kernel32.SetInformationJobObject(
                    self._job, _EXTENDED_LIMIT_CLASS, ctypes.byref(info), ctypes.sizeof(info))

    def _close_job(self) -> None:
        with self._lock:
            job, self._job = self._job, None
        if job:
            _kernel32.CloseHandle(job)

    def end(self) -> None:
        """Encerra o programa e tudo que ele abriu. Pode ser chamada mais de uma vez e de outra linha de execução."""
        self._patience.cancel()
        self._close_job()
        if self.popen.poll() is None:
            self.popen.kill()

    def finish(self) -> None:
        """Fecha a conversa, espera o programa sair sozinho e o encerra se ele demorar."""
        try:
            if self.popen.stdin:
                self.popen.stdin.close()
        except OSError:
            pass  # o programa já tinha fechado
        self._wait(3)
        self.end()
        self._wait(2)
        if self.popen.stdout:
            self.popen.stdout.close()

    def _wait(self, seconds: float) -> None:
        try:
            self.popen.wait(seconds)
        except subprocess.TimeoutExpired:
            pass


def run_hidden_job(
    args: list[str], timeout_s: float, env: Optional[dict[str, str]] = None, cwd: Optional[str] = None, say: bytes = b""
) -> tuple[int, str, str]:
    """Diz o que houver para dizer e roda até o fim. Se passar do tempo, encerra o programa e tudo que ele abriu."""
    program = HiddenProcess(args, env, cwd, talk=bool(say))
    try:
        out, err = program.popen.communicate(say or None, timeout=timeout_s)
        return program.popen.returncode or 0, out.decode("utf-8", "replace"), (err or b"").decode("utf-8", "replace")
    except subprocess.TimeoutExpired as exc:
        program.end()
        try:
            exc.output, _ = program.popen.communicate(timeout=2)
        except (subprocess.TimeoutExpired, OSError, ValueError):
            pass
        raise
    finally:
        program.end()
