"""Win32 e WebView2 por ctypes: protótipos, monitores, conta de posição e a janela que mostra uma página."""

from __future__ import annotations

import ctypes
import json
import threading
from ctypes import wintypes
from dataclasses import dataclass
from pathlib import Path
from typing import Any, Callable, Optional

from .config_store import applog
from .win32_com import E_NOTIMPL, GUID, S_OK, ComObject, add_ref, call, guid, query_interface, release

# ---------------- Protótipos ----------------

LRESULT = ctypes.c_ssize_t
WNDPROC = ctypes.WINFUNCTYPE(LRESULT, wintypes.HWND, wintypes.UINT, wintypes.WPARAM, wintypes.LPARAM)
P = ctypes.POINTER

user32 = ctypes.WinDLL("user32", use_last_error=True)
kernel32 = ctypes.WinDLL("kernel32", use_last_error=True)
gdi32 = ctypes.WinDLL("gdi32", use_last_error=True)
ole32 = ctypes.WinDLL("ole32", use_last_error=True)
shell32 = ctypes.WinDLL("shell32", use_last_error=True)
dwmapi = ctypes.WinDLL("dwmapi", use_last_error=True)
shcore = ctypes.WinDLL("shcore", use_last_error=True)


class WNDCLASSEXW(ctypes.Structure):
    _fields_ = [
        ("cbSize", wintypes.UINT),
        ("style", wintypes.UINT),
        ("lpfnWndProc", WNDPROC),
        ("cbClsExtra", ctypes.c_int),
        ("cbWndExtra", ctypes.c_int),
        ("hInstance", wintypes.HINSTANCE),
        ("hIcon", wintypes.HICON),
        ("hCursor", wintypes.HICON),
        ("hbrBackground", wintypes.HBRUSH),
        ("lpszMenuName", wintypes.LPCWSTR),
        ("lpszClassName", wintypes.LPCWSTR),
        ("hIconSm", wintypes.HICON),
    ]


class NOTIFYICONDATAW(ctypes.Structure):
    _fields_ = [
        ("cbSize", wintypes.DWORD),
        ("hWnd", wintypes.HWND),
        ("uID", wintypes.UINT),
        ("uFlags", wintypes.UINT),
        ("uCallbackMessage", wintypes.UINT),
        ("hIcon", wintypes.HICON),
        ("szTip", wintypes.WCHAR * 128),
        ("dwState", wintypes.DWORD),
        ("dwStateMask", wintypes.DWORD),
        ("szInfo", wintypes.WCHAR * 256),
        ("uTimeoutOrVersion", wintypes.UINT),
        ("szInfoTitle", wintypes.WCHAR * 64),
        ("dwInfoFlags", wintypes.DWORD),
        ("guidItem", GUID),
        ("hBalloonIcon", wintypes.HICON),
    ]


class MONITORINFOEXW(ctypes.Structure):
    _fields_ = [
        ("cbSize", wintypes.DWORD),
        ("rcMonitor", wintypes.RECT),
        ("rcWork", wintypes.RECT),
        ("dwFlags", wintypes.DWORD),
        ("szDevice", wintypes.WCHAR * 32),
    ]


class DWM_BLURBEHIND(ctypes.Structure):
    _fields_ = [
        ("dwFlags", wintypes.DWORD),
        ("fEnable", wintypes.BOOL),
        ("hRgnBlur", wintypes.HRGN),
        ("fTransitionOnMaximized", wintypes.BOOL),
    ]


GWL_STYLE, GWL_EXSTYLE = -16, -20
WS_CAPTION, WS_MAXIMIZE = 0x00C00000, 0x01000000
WS_EX_TRANSPARENT, WS_EX_TOOLWINDOW, WS_EX_NOACTIVATE = 0x20, 0x80, 0x08000000

MONITORENUMPROC = ctypes.WINFUNCTYPE(wintypes.BOOL, wintypes.HMONITOR, wintypes.HDC, P(wintypes.RECT), wintypes.LPARAM)

_BOOL, _INT, _UINT, _DWORD, _HWND, _TEXT = (
    wintypes.BOOL, ctypes.c_int, wintypes.UINT, wintypes.DWORD, wintypes.HWND, wintypes.LPCWSTR,
)
_PROTOTYPES: tuple[tuple[Any, str, Any, tuple[Any, ...]], ...] = (
    (user32, "DefWindowProcW", LRESULT, (_HWND, _UINT, wintypes.WPARAM, wintypes.LPARAM)),
    (user32, "RegisterClassExW", wintypes.ATOM, (P(WNDCLASSEXW),)),
    (user32, "CreateWindowExW", _HWND, (
        _DWORD, _TEXT, _TEXT, _DWORD, _INT, _INT, _INT, _INT, _HWND, wintypes.HMENU, wintypes.HINSTANCE, ctypes.c_void_p,
    )),
    (user32, "DestroyWindow", _BOOL, (_HWND,)),
    (user32, "FindWindowW", _HWND, (_TEXT, _TEXT)),
    (user32, "IsWindow", _BOOL, (_HWND,)),
    (user32, "IsWindowVisible", _BOOL, (_HWND,)),
    (user32, "SetWindowTextW", _BOOL, (_HWND, _TEXT)),
    (user32, "ShowWindow", _BOOL, (_HWND, _INT)),
    (user32, "SetForegroundWindow", _BOOL, (_HWND,)),
    (user32, "GetForegroundWindow", _HWND, ()),
    (user32, "GetClassNameW", _INT, (_HWND, wintypes.LPWSTR, _INT)),
    (user32, "MonitorFromWindow", wintypes.HMONITOR, (_HWND, _DWORD)),
    (user32, "AllowSetForegroundWindow", _BOOL, (_DWORD,)),
    (user32, "GetWindowThreadProcessId", _DWORD, (_HWND, P(_DWORD))),
    (user32, "SetWindowPos", _BOOL, (_HWND, _HWND, _INT, _INT, _INT, _INT, _UINT)),
    (user32, "GetClientRect", _BOOL, (_HWND, P(wintypes.RECT))),
    (user32, "GetWindowRect", _BOOL, (_HWND, P(wintypes.RECT))),
    (user32, "GetCursorPos", _BOOL, (P(wintypes.POINT),)),
    (user32, "GetAsyncKeyState", ctypes.c_short, (_INT,)),
    (user32, "GetSystemMetrics", _INT, (_INT,)),
    (user32, "GetMessageW", _INT, (P(wintypes.MSG), _HWND, _UINT, _UINT)),
    (user32, "TranslateMessage", _BOOL, (P(wintypes.MSG),)),
    (user32, "DispatchMessageW", LRESULT, (P(wintypes.MSG),)),
    (user32, "PostMessageW", _BOOL, (_HWND, _UINT, wintypes.WPARAM, wintypes.LPARAM)),
    (user32, "PostQuitMessage", None, (_INT,)),
    (user32, "RegisterWindowMessageW", _UINT, (_TEXT,)),
    (user32, "GetWindowLongPtrW", ctypes.c_ssize_t, (_HWND, _INT)),
    (user32, "SetWindowLongPtrW", ctypes.c_ssize_t, (_HWND, _INT, ctypes.c_ssize_t)),
    (user32, "LoadCursorW", wintypes.HICON, (wintypes.HINSTANCE, ctypes.c_void_p)),
    (user32, "LoadImageW", wintypes.HANDLE, (wintypes.HINSTANCE, _TEXT, _UINT, _INT, _INT, _UINT)),
    (user32, "CreatePopupMenu", wintypes.HMENU, ()),
    (user32, "AppendMenuW", _BOOL, (wintypes.HMENU, _UINT, ctypes.c_size_t, _TEXT)),
    (user32, "TrackPopupMenu", _INT, (wintypes.HMENU, _UINT, _INT, _INT, _INT, _HWND, ctypes.c_void_p)),
    (user32, "DestroyMenu", _BOOL, (wintypes.HMENU,)),
    (user32, "MessageBoxW", _INT, (_HWND, _TEXT, _TEXT, _UINT)),
    (user32, "SetProcessDpiAwarenessContext", _BOOL, (ctypes.c_void_p,)),
    (user32, "EnumDisplayMonitors", _BOOL, (wintypes.HDC, P(wintypes.RECT), MONITORENUMPROC, wintypes.LPARAM)),
    (user32, "GetMonitorInfoW", _BOOL, (wintypes.HMONITOR, P(MONITORINFOEXW))),
    (shcore, "GetDpiForMonitor", ctypes.c_long, (wintypes.HMONITOR, _INT, P(_UINT), P(_UINT))),
    (kernel32, "GetModuleHandleW", wintypes.HINSTANCE, (_TEXT,)),
    (kernel32, "CreateMutexW", wintypes.HANDLE, (ctypes.c_void_p, _BOOL, _TEXT)),
    (kernel32, "CloseHandle", _BOOL, (wintypes.HANDLE,)),
    (ole32, "OleInitialize", ctypes.c_long, (ctypes.c_void_p,)),
    (ole32, "CoTaskMemAlloc", ctypes.c_void_p, (ctypes.c_size_t,)),
    (ole32, "CoTaskMemFree", None, (ctypes.c_void_p,)),
    (gdi32, "CreateRectRgn", wintypes.HRGN, (_INT, _INT, _INT, _INT)),
    (gdi32, "DeleteObject", _BOOL, (wintypes.HGDIOBJ,)),
    (dwmapi, "DwmEnableBlurBehindWindow", ctypes.c_long, (_HWND, P(DWM_BLURBEHIND))),
    (shell32, "Shell_NotifyIconW", _BOOL, (_DWORD, P(NOTIFYICONDATAW))),
    (shell32, "SetCurrentProcessExplicitAppUserModelID", ctypes.c_long, (_TEXT,)),
)
for _dll, _name, _restype, _argtypes in _PROTOTYPES:
    _fn = getattr(_dll, _name)
    _fn.restype, _fn.argtypes = _restype, list(_argtypes)


# ---------------- Monitores e posição ----------------

HOT_PAD = 10.0  # folga em volta da pílula, em pontos da tela
Area = tuple[int, int, int, int]  # esquerda, topo, largura, altura


@dataclass(frozen=True)
class Monitor:
    name: str
    rect: Area
    work: Area  # sem a barra de tarefas
    primary: bool
    scale: float


def list_monitors() -> list[Monitor]:
    out: list[Monitor] = []

    def visit(handle: int, _hdc: int, _rect: Any, _data: int) -> bool:
        info = MONITORINFOEXW(cbSize=ctypes.sizeof(MONITORINFOEXW))
        if user32.GetMonitorInfoW(handle, ctypes.byref(info)):
            dx, dy = wintypes.UINT(96), wintypes.UINT(96)
            shcore.GetDpiForMonitor(handle, 0, ctypes.byref(dx), ctypes.byref(dy))
            m, w = info.rcMonitor, info.rcWork
            out.append(Monitor(
                info.szDevice,
                (m.left, m.top, m.right - m.left, m.bottom - m.top),
                (w.left, w.top, w.right - w.left, w.bottom - w.top),
                bool(info.dwFlags & 1),
                (dx.value or 96) / 96.0,
            ))
        return True

    user32.EnumDisplayMonitors(None, None, MONITORENUMPROC(visit), 0)
    return out


def pick_monitor(monitors: list[Monitor], wanted: str) -> Optional[Monitor]:
    """O monitor escolhido. Se ele foi desligado, vale o principal."""
    return (
        next((m for m in monitors if wanted and m.name == wanted), None)
        or next((m for m in monitors if m.primary), None)
        or (monitors[0] if monitors else None)
    )


def window_size(edge: str, monitor: Monitor) -> tuple[int, int]:
    """Tamanho da janela da pílula, que inclui o espaço do cartão. Nunca maior que a área livre da tela."""
    w, h = (760, 560) if edge in ("top", "bottom") else (384, 520)
    return min(round(w * monitor.scale), monitor.work[2]), min(round(h * monitor.scale), monitor.work[3])


def edge_position(edge: str, ratio: float, area: Area, size: tuple[int, int]) -> tuple[int, int]:
    ax, ay, aw, ah = area
    ww, wh = size

    def along(start: int, length: int, window: int) -> int:
        return max(start, min(start + max(0, length - window), round(start + length * ratio - window / 2.0)))

    if edge in ("top", "bottom"):
        return along(ax, aw, ww), ay if edge == "top" else ay + ah - wh
    return ax if edge == "left" else ax + aw - ww, along(ay, ah, wh)


def nearest_edge(x: float, y: float, area: Area) -> tuple[str, float]:
    ax, ay, aw, ah = area
    distances = {"left": x - ax, "right": ax + aw - x, "top": y - ay, "bottom": ay + ah - y}
    edge = min(distances, key=lambda k: distances[k])
    ratio = (x - ax) / aw if edge in ("top", "bottom") else (y - ay) / ah
    return edge, max(0.0, min(1.0, ratio))


def rect_distance(area: Area, x: float, y: float) -> float:
    dx = max(0.0, area[0] - x, x - (area[0] + area[2]))
    dy = max(0.0, area[1] - y, y - (area[1] + area[3]))
    return (dx * dx + dy * dy) ** 0.5


def cursor_in_hot(rects: list[list[float]], x: float, y: float, size: tuple[float, float]) -> bool:
    """O ponteiro está na pílula, no cartão ou no caminho entre os dois? Fora disso, o clique passa direto."""
    if not rects or not (0 <= x < size[0] and 0 <= y < size[1]):
        return False
    if any(r[0] - HOT_PAD <= x < r[0] + r[2] + HOT_PAD and r[1] - HOT_PAD <= y < r[1] + r[3] + HOT_PAD for r in rects):
        return True
    if len(rects) < 2:
        return False
    return (
        min(r[0] for r in rects) <= x < max(r[0] + r[2] for r in rects)
        and min(r[1] for r in rects) <= y < max(r[1] + r[3] for r in rects)
    )


# A área de trabalho, o menu Iniciar e a troca de janelas também ocupam a tela inteira.
SHELL_CLASSES = (
    "Progman", "WorkerW", "Windows.UI.Core.CoreWindow", "XamlExplorerHostIslandWindow", "MultitaskingViewFrame",
    "ForegroundStaging",
)


def is_fullscreen(window: wintypes.RECT, screen: wintypes.RECT, style: int, ex_style: int, class_name: str) -> bool:
    """Jogo ou vídeo em tela cheia. Janela maximizada, área de trabalho e camadas transparentes não contam."""
    if class_name in SHELL_CLASSES or ex_style & (WS_EX_TOOLWINDOW | WS_EX_TRANSPARENT | WS_EX_NOACTIVATE):
        return False
    if style & WS_MAXIMIZE and style & WS_CAPTION == WS_CAPTION:
        return False
    return (window.left <= screen.left and window.top <= screen.top
            and window.right >= screen.right and window.bottom >= screen.bottom)


def fullscreen_in_front() -> bool:
    hwnd = user32.GetForegroundWindow()
    rect, info = wintypes.RECT(), MONITORINFOEXW(cbSize=ctypes.sizeof(MONITORINFOEXW))
    if not hwnd or not user32.GetWindowRect(hwnd, ctypes.byref(rect)):
        return False
    if not user32.GetMonitorInfoW(user32.MonitorFromWindow(hwnd, 2), ctypes.byref(info)):
        return False
    name = ctypes.create_unicode_buffer(128)
    user32.GetClassNameW(hwnd, name, len(name))
    styles = (user32.GetWindowLongPtrW(hwnd, kind) for kind in (GWL_STYLE, GWL_EXSTYLE))
    return is_fullscreen(rect, info.rcMonitor, *styles, name.value)


def hot_rects(raw: Any) -> list[list[float]]:
    """A página manda as áreas em pontos da tela. Só passa o que tiver quatro números."""
    return [
        [float(n) for n in r] for r in (raw if isinstance(raw, list) else [])
        if isinstance(r, list) and len(r) == 4 and all(type(n) in (int, float) and n == n for n in r)
    ]


# ---------------- WebView2 ----------------

IID_ENVIRONMENT_READY = guid("4e8a3389-c9d8-4bd2-b6b5-124fee6cc14d")
IID_CONTROLLER_READY = guid("6c4819f3-c9b7-4260-8127-c9f5bde7f68c")
IID_MESSAGE_RECEIVED = guid("57213f19-00e6-49fa-8e07-898ea01ecbd2")
IID_CONTROLLER2 = guid("c979903e-d4ca-4228-92eb-47ee3fa96eab")
IID_OPTIONS = guid("2fde08a8-1e9a-4766-8c05-95a9ceb9d1c5")

_PTR = ctypes.c_void_p
_COMPLETED = ctypes.WINFUNCTYPE(ctypes.c_int32, _PTR, ctypes.c_int32, _PTR)
_EVENT = ctypes.WINFUNCTYPE(ctypes.c_int32, _PTR, _PTR, _PTR)

# A página fala com o Python por aqui: ponte.pedir(comando, dados) e ponte.ouvir(aviso, função).
BRIDGE_JS = """
(() => {
  if (window.ponte || !window.chrome?.webview) return;
  const espera = new Map(), ouvintes = new Map();
  let proximo = 1;
  window.chrome.webview.addEventListener('message', ({data: m}) => {
    if (m?.type === 'res') {
      const p = espera.get(m.id);
      espera.delete(m.id);
      if (p) m.ok ? p.resolve(m.data) : p.reject(new Error(m.err || 'falha'));
    } else if (m?.type === 'ev') {
      for (const f of ouvintes.get(m.name) || []) try { f(m.payload); } catch (e) { console.error(e); }
    }
  });
  window.ponte = {
    pedir: (cmd, args = {}) => new Promise((resolve, reject) => {
      const id = proximo++;
      espera.set(id, {resolve, reject});
      window.chrome.webview.postMessage({type: 'invoke', id, cmd, args});
    }),
    ouvir: (nome, f) => { ouvintes.set(nome, [...(ouvintes.get(nome) || []), f]); },
  };
})();
"""


def webview_runtime_version(loader: ctypes.WinDLL) -> Optional[str]:
    """Versão do WebView2 instalado no Windows, ou None quando ele não existe."""
    fn = loader.GetAvailableCoreWebView2BrowserVersionString
    fn.argtypes, fn.restype = [wintypes.LPCWSTR, P(_PTR)], ctypes.c_int32
    out = _PTR()
    if fn(None, ctypes.byref(out)) < 0 or not out.value:
        return None
    try:
        return ctypes.wstring_at(out.value)
    finally:
        ole32.CoTaskMemFree(out.value)


# O WebView2 procura novidades na internet por conta própria. As páginas do painel estão no disco: sem conseguir
# encontrar endereço nenhum, ele não tem com quem falar.
BROWSER_ARGUMENTS = '--host-resolver-rules="MAP * ~NOTFOUND"'
LOADER_TARGET = "131.0.2903.40"  # a versão do WebView2 que o WebView2Loader.dll desta pasta pede por padrão


def environment_options() -> ComObject:
    """As opções de abertura do WebView2 (ICoreWebView2EnvironmentOptions): cada uma tem um "get" e um "put"."""
    get = ctypes.WINFUNCTYPE(ctypes.c_int32, _PTR, P(_PTR))
    get_flag = ctypes.WINFUNCTYPE(ctypes.c_int32, _PTR, P(wintypes.BOOL))
    put = ctypes.WINFUNCTYPE(ctypes.c_int32, _PTR, _PTR)

    def text(value: str) -> Callable[[int, Any], int]:
        def give(_this: int, out: Any) -> int:
            copy = ctypes.create_unicode_buffer(value)
            out[0] = ole32.CoTaskMemAlloc(ctypes.sizeof(copy))  # quem pede é que devolve esta memória
            ctypes.memmove(out[0], copy, ctypes.sizeof(copy))
            return S_OK
        return give

    def empty(_this: int, out: Any) -> int:
        out[0] = 0
        return S_OK

    def refuse(_this: int, _value: int) -> int:
        return E_NOTIMPL

    return ComObject(
        IID_OPTIONS,
        (get, text(BROWSER_ARGUMENTS)), (put, refuse),
        (get, empty), (put, refuse),  # idioma: o do Windows
        (get, text(LOADER_TARGET)), (put, refuse),
        (get_flag, empty), (put, refuse),  # entrar sozinho com a conta do Windows: não
    )


class WebViewHost:
    """Uma página do painel dentro de uma janela do Windows. Tudo aqui roda na linha de execução da janela."""

    def __init__(
        self, loader: ctypes.WinDLL, hwnd: int, user_data: Path, *, transparent: bool,
        on_command: Callable[[str, dict[str, Any]], Any], post: Callable[[Callable[[], None]], None],
        on_failure: Callable[[str], None],
    ) -> None:
        self._loader = loader
        self._hwnd = hwnd
        self._user_data = user_data
        self._transparent = transparent
        self._on_command = on_command
        self._post = post
        self._on_failure = on_failure
        self._url = ""
        self._visible = True
        self._controller: Optional[int] = None
        self._controller2: Optional[int] = None
        self._webview: Optional[int] = None
        self._options = environment_options()
        self._handlers: list[ComObject] = []  # o WebView2 guarda só o endereço deles
        self._closed = False

    @property
    def ready(self) -> bool:
        return self._webview is not None

    def open(self, url: str) -> None:
        self._url = url
        self._user_data.mkdir(parents=True, exist_ok=True)
        create = self._loader.CreateCoreWebView2EnvironmentWithOptions
        create.argtypes, create.restype = [wintypes.LPCWSTR, wintypes.LPCWSTR, _PTR, _PTR], ctypes.c_int32
        handler = self._handler(IID_ENVIRONMENT_READY, _COMPLETED, self._on_environment)
        self._check("ambiente", create(None, str(self._user_data), self._options.ptr, handler))

    def _handler(self, iid: GUID, signature: Any, action: Callable[[int, int], None]) -> int:
        def invoke(_this: int, a: int, b: int) -> int:
            try:
                action(a, b)
            except Exception as exc:  # uma falha aqui não pode atravessar para dentro do WebView2
                applog(f"webview2: {type(exc).__name__}: {exc}")
            return 0

        self._handlers.append(ComObject(iid, (signature, invoke)))
        return self._handlers[-1].ptr

    def _check(self, step: str, hr: int) -> bool:
        if hr >= 0:
            return True
        self._on_failure(f"{step} hr={hr & 0xFFFFFFFF:#010x}")
        return False

    def _on_environment(self, hr: int, environment: int) -> None:
        if self._closed or not self._check("ambiente", hr):
            return
        handler = self._handler(IID_CONTROLLER_READY, _COMPLETED, self._on_controller)
        self._check("controle", call(environment, 3, (wintypes.HWND, self._hwnd), (_PTR, handler)))

    def _on_controller(self, hr: int, controller: int) -> None:
        if self._closed or not self._check("controle", hr):
            return
        add_ref(controller)
        self._controller = controller
        self._controller2 = query_interface(controller, IID_CONTROLLER2)
        if self._controller2:
            # Cor na ordem A, R, G, B. A pílula é transparente; a janela de ajustes abre já escura.
            color = bytes(4) if self._transparent else bytes((255, 24, 24, 27))
            call(self._controller2, 27, (ctypes.c_uint32, int.from_bytes(color, "little")))
        out = _PTR()
        self._check("página", call(controller, 25, (P(_PTR), ctypes.byref(out))))
        if not out.value:
            return
        settings = _PTR()
        call(out.value, 3, (P(_PTR), ctypes.byref(settings)))
        if settings.value:
            for slot in (8, 10, 12, 14):  # caixas de diálogo, barra de status, ferramentas, menu do navegador
                call(settings.value, slot, (wintypes.BOOL, 0))
            release(settings.value)
        call(out.value, 27, (wintypes.LPCWSTR, BRIDGE_JS), (_PTR, None))
        token = ctypes.c_int64()
        handler = self._handler(IID_MESSAGE_RECEIVED, _EVENT, self._on_message)
        call(out.value, 34, (_PTR, handler), (P(ctypes.c_int64), ctypes.byref(token)))
        self._webview = out.value
        self.fit()
        self.set_visible(self._visible)
        call(out.value, 5, (wintypes.LPCWSTR, self._url))

    # ---- conversa com a página ----

    def _on_message(self, _sender: int, args: int) -> None:
        raw = _PTR()
        if not args or call(args, 4, (P(_PTR), ctypes.byref(raw))) < 0 or not raw.value:
            return
        try:
            text = ctypes.wstring_at(raw.value)
        finally:
            ole32.CoTaskMemFree(raw.value)
        try:
            message = json.loads(text)
        except ValueError:
            return
        if not isinstance(message, dict) or message.get("type") != "invoke":
            return
        cid, args_in = message.get("id"), message.get("args")

        def answer(work: Callable[[], Any]) -> dict[str, Any]:
            try:
                return {"type": "res", "id": cid, "ok": True, "data": work()}
            except Exception as exc:
                return {"type": "res", "id": cid, "ok": False, "err": str(exc)}

        result = answer(lambda: self._on_command(str(message.get("cmd") or ""), args_in if isinstance(args_in, dict) else {}))
        slow = result.get("data")
        if not callable(slow):
            self._send(result)
            return

        def worker() -> None:
            late = answer(slow)
            self._post(lambda: self._send(late))

        threading.Thread(target=worker, daemon=True, name="comando-demorado").start()

    def _send(self, message: dict[str, Any]) -> None:
        if self._webview:
            call(self._webview, 32, (wintypes.LPCWSTR, json.dumps(message, ensure_ascii=False)))

    def emit(self, name: str, payload: Any) -> None:
        self._send({"type": "ev", "name": name, "payload": payload})

    # ---- janela ----

    def fit(self) -> None:
        rect = wintypes.RECT()
        if self._controller and user32.GetClientRect(self._hwnd, ctypes.byref(rect)):
            call(self._controller, 6, (P(wintypes.RECT), ctypes.byref(rect)))

    def moved(self) -> None:
        if self._controller:
            call(self._controller, 23)

    def set_zoom(self, zoom: float) -> None:
        if self._controller:
            call(self._controller, 8, (ctypes.c_double, zoom))

    def set_visible(self, on: bool) -> None:
        """Escondida, a página para de gastar processador."""
        self._visible = on
        if self._controller:
            call(self._controller, 4, (wintypes.BOOL, on))

    def close(self) -> None:
        self._closed = True
        if self._controller:
            call(self._controller, 24)
        for ptr in (self._webview, self._controller2, self._controller):
            release(ptr)
        self._webview = self._controller2 = self._controller = None
