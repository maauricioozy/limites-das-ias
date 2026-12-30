"""O aplicativo: janela da pílula, janela de ajustes, ícone da bandeja e as ações pedidas pelas páginas."""

from __future__ import annotations

import ctypes
import os
import queue
import threading
import time
from ctypes import wintypes
from dataclasses import dataclass, replace
from pathlib import Path
from typing import Any, Callable, Optional

from . import activity_watch, autostart, aviso, claude_hooks, config_store, demo, providers, tray_gfx
from .activity_watch import ActivityMonitor, StateStore
from .config_store import APP_NAME, APP_VERSION, PROVIDER_IDS, applog, provider_label, tr
from .win32_webview import (
    DWM_BLURBEHIND, GWL_EXSTYLE, NOTIFYICONDATAW, WNDCLASSEXW, WNDPROC, WS_EX_NOACTIVATE, WS_EX_TOOLWINDOW,
    WS_EX_TRANSPARENT, WebViewHost, cursor_in_hot, dwmapi, edge_position, fullscreen_in_front, gdi32, hot_rects,
    kernel32, list_monitors, nearest_edge, ole32, pick_monitor, rect_distance, shell32, user32, webview_runtime_version,
    window_size,
)

WM_DESTROY, WM_SIZE, WM_CLOSE, WM_DPICHANGED = 0x0002, 0x0005, 0x0010, 0x02E0
WM_LBUTTONUP, WM_RBUTTONUP = 0x0202, 0x0205
WM_TRAY = 0x0400 + 1
WM_RUN, WM_SHOW_SETTINGS, WM_QUIT_APP = 0x8000 + 10, 0x8000 + 11, 0x8000 + 12

WS_POPUP, WS_OVERLAPPEDWINDOW = 0x80000000, 0x00CF0000
WS_EX_TOPMOST, WS_EX_APPWINDOW, WS_EX_LAYERED = 0x8, 0x40000, 0x80000
HWND_TOPMOST = -1
SWP_NOSIZE, SWP_NOMOVE, SWP_NOZORDER, SWP_NOACTIVATE, SWP_FRAMECHANGED = 0x1, 0x2, 0x4, 0x10, 0x20
SW_HIDE, SW_SHOWNOACTIVATE, SW_RESTORE = 0, 4, 9
NIM_ADD, NIM_MODIFY, NIM_DELETE = 0, 1, 2

WATCHDOG_MS = 50
LEAVE_MS = 300
SETTINGS_SIZE = (600, 700)

LINKS = {
    "claude": "https://claude.ai/settings/usage",
    "codex": "https://chatgpt.com/#settings/Account",
    "antigravity": "https://antigravity.google",
    "instalar-claude": "https://code.claude.com/docs/{lang}/setup",
    "instalar-codex": "https://learn.chatgpt.com/docs/codex/cli",
    "projeto": "https://github.com/maauricioozy/limites-das-ias",
    "codenotch": "https://github.com/vinzdg/codenotch",
    "codenotch-windows": "https://github.com/Im-Midi/codenotch-windows",
}
OPTIONS = (
    "lang", "theme", "scale", "pill_visible", "pill_providers", "tray_visible", "tray_mode", "tray_providers",
    "antigravity_limit", "antigravity_model", "show_sessions",
)


@dataclass(frozen=True)
class Options:
    demo: bool = False
    scene: str = "normal"
    offscreen: bool = False  # abre longe da área visível, sem bandeja e sem tomar o foco
    close_after: float = 0.0
    selftest: bool = False

    @property
    def suffix(self) -> str:
        """Demonstração e teste têm nome próprio no Windows e convivem com o painel de verdade."""
        if self.offscreen:
            return f".Teste{os.getpid()}"
        return ".Demonstracao" if self.demo else ""


def _central(suffix: str) -> Optional[int]:
    return user32.FindWindowW(f"{aviso.WINDOW}{suffix}", None)


def claim_instance(suffix: str) -> bool:
    """False quando o painel já está aberto. A trava dura enquanto o programa durar."""
    ctypes.set_last_error(0)
    kernel32.CreateMutexW(None, False, f"Local\\LimitesDasIAs{suffix}")
    return ctypes.get_last_error() != 183  # ERROR_ALREADY_EXISTS


def show_running_settings(suffix: str) -> None:
    hwnd = _central(suffix)
    if hwnd:
        pid = wintypes.DWORD()
        user32.GetWindowThreadProcessId(hwnd, ctypes.byref(pid))
        user32.AllowSetForegroundWindow(pid.value)
        user32.PostMessageW(hwnd, WM_SHOW_SETTINGS, 0, 0)


def close_running(timeout: float = 10.0) -> bool:
    """Pede para o painel aberto fechar. Usado ao atualizar e ao desinstalar."""
    until = time.monotonic() + timeout
    while True:
        windows = [h for h in (_central(""), _central(".Demonstracao")) if h]
        if not windows:
            return True
        if time.monotonic() > until:
            return False
        for hwnd in windows:
            user32.PostMessageW(hwnd, WM_QUIT_APP, 0, 0)
        time.sleep(0.2)


class App:
    def __init__(self, root: Path, options: Options) -> None:
        self.root = root
        self.options = options
        self.assets = root / "limites" / "assets"
        self.loader = ctypes.WinDLL(str(root / "limites" / "webview2" / "WebView2Loader.dll"))
        self.exit_code = 0

        first_time = not config_store.config_path().exists()
        self.cfg = config_store.load_config()
        if options.demo and first_time:
            self.cfg = replace(self.cfg, show_sessions=True)

        self._queue: queue.SimpleQueue[Callable[[], Any]] = queue.SimpleQueue()
        self._stop = threading.Event()
        self._hwnds: dict[str, int] = {}
        self._pages: dict[str, WebViewHost] = {}
        self._ready: set[str] = set()
        self._wndproc = WNDPROC(self._on_window_message)
        self._taskbar_created = user32.RegisterWindowMessageW("TaskbarCreated")
        self._tray_added = False
        self._tray_key: Any = None
        self._tray_icon: Optional[int] = None
        self._app_icon: Optional[int] = None
        self._hot: list[list[float]] = []
        self._expanded = False
        self._dragging = False
        self._zoom = 1.0
        self._zoom_fixes = 0

        self.glyphs = tray_gfx.collect_glyphs(self.assets)
        self.store = StateStore()
        self.demo: Optional[demo.Demo] = None
        self.providers: dict[str, Any]
        if options.demo:
            self.demo = demo.Demo(self._on_reading, options.scene)
            self.providers = dict(self.demo.providers)
        else:
            self.providers = {
                "claude": providers.ClaudeProvider(self._on_reading, activity_watch.changed_since),
                "codex": providers.CodexProvider(self._on_reading),
                "antigravity": providers.AntigravityProvider(self._on_reading),
            }
        self.commands: dict[str, Callable[[dict[str, Any]], Any]] = {
            "get_pill": lambda _: self._pill_data(),
            "get_settings": lambda _: self._settings_data(),
            "set_option": lambda a: self._set_option(str(a.get("name")), a.get("value")),
            "set_hot": self._set_hot,
            "report_dpr": self._report_dpr,
            "drag_begin": lambda _: self._start_drag(),
            "refresh": lambda _: self._refresh(),
            "open_link": lambda a: self._open(
                LINKS[str(a.get("id"))].format(lang=config_store.resolved_lang(self.cfg.lang))),
            "open_settings": lambda _: self._open_settings(),
            "open_data_dir": lambda _: self._open(str(config_store.data_dir())),
            "reset_position": lambda _: self._reset_position(),
            "tray_preview": self._tray_preview,
            "set_autostart": self._set_autostart,
            "set_hooks": self._set_hooks,
            "page_ready": self._page_ready,
            "log_js": lambda a: applog(f"página: {str(a.get('msg'))[:600]}"),
        }

    # ---------------- Linha de execução da janela ----------------

    def ui(self, action: Callable[[], Any]) -> None:
        """Janelas e páginas só aceitam ordens da linha de execução que as criou."""
        self._queue.put(action)
        hwnd = self._hwnds.get("central")
        if hwnd:
            user32.PostMessageW(hwnd, WM_RUN, 0, 0)

    def _drain(self) -> None:
        while True:
            try:
                action = self._queue.get_nowait()
            except queue.Empty:
                return
            try:
                action()
            except Exception as exc:
                applog(f"ação da janela falhou: {type(exc).__name__}: {exc}")

    def emit(self, name: str, payload: Any = None) -> None:
        def send() -> None:
            for page in self._pages.values():
                page.emit(name, payload)

        self.ui(send)

    def _command(self, name: str, args: dict[str, Any]) -> Any:
        if name not in self.commands:
            raise ValueError(f"comando desconhecido: {name}")
        return self.commands[name](args)

    # ---------------- Dados ----------------

    def _on_reading(self, pid: str, snapshot: dict[str, Any]) -> None:
        self.emit("reading", {"id": pid, "snapshot": snapshot})
        self.ui(self._update_tray)

    def _on_hook(self, event: str, sid: str, cwd: str) -> None:
        if self.cfg.show_sessions and not self.demo and self.store.apply(event, sid, cwd, from_hook=True):
            self._emit_state()

    def _state(self) -> dict[str, Any]:
        state = self.store.snapshot(self.cfg.lang)
        if self.demo and self.cfg.show_sessions:
            state["sessions"] = demo.scene_sessions()
        return state

    def _emit_state(self) -> None:
        self.emit("state", self._state())

    def _public_options(self) -> dict[str, Any]:
        return {name: getattr(self.cfg, name) for name in OPTIONS}

    def _pill_data(self) -> dict[str, Any]:
        return {
            "options": self._public_options(), "edge": self.cfg.edge, "glyphs": self.glyphs, "state": self._state(),
            "readings": {pid: p.get() for pid, p in self.providers.items()},
        }

    def _settings_data(self) -> dict[str, Any]:
        return {
            "options": self._public_options(),
            "langResolved": config_store.resolved_lang(self.cfg.lang),
            "glyphs": self.glyphs,
            "providers": [
                {"id": pid, "status": snap["status"], "note": snap["note"], "left": self._left(pid)}
                for pid, snap in ((pid, p.get()) for pid, p in self.providers.items())
            ],
            "autostart": False if self.demo else autostart.is_enabled(),
            "hooks": "off" if self.demo else claude_hooks.status(),
            "version": APP_VERSION, "demo": bool(self.demo), "dataDir": str(config_store.data_dir()),
        }

    def _left(self, pid: str) -> Optional[int]:
        cfg = self.cfg
        return config_store.left_pct(self.providers[pid].get(), pid, cfg.antigravity_limit, cfg.antigravity_model)

    # ---------------- Escolhas ----------------

    def _save(self, **changes: Any) -> None:
        base = self.cfg
        if config_store.is_load_degraded():
            base = config_store.load_config()  # talvez agora dê para ler as escolhas antigas
        cfg = config_store.config_from({**base.to_dict(), **changes})
        if not config_store.save_config(cfg):
            raise OSError("save")
        self.cfg = cfg

    def _set_option(self, name: str, value: Any) -> dict[str, Any]:
        if name not in OPTIONS:
            raise ValueError(f"opção desconhecida: {name}")
        before = self.cfg
        self._save(**{name: value})
        if name in ("pill_visible", "tray_visible"):
            self._apply_visibility()
        if name == "show_sessions" and not self.cfg.show_sessions:
            self.store.clear()
        if name == "pill_providers" and before.pill_providers != self.cfg.pill_providers:
            self.providers["antigravity"].request_refresh()
        self.emit("options", self._public_options())
        self._emit_state()
        self._update_tray()
        return self._public_options()

    def _set_autostart(self, args: dict[str, Any]) -> bool:
        if self.demo:
            raise ValueError("demo")
        return autostart.set_enabled(bool(args.get("on")), self.root / "limites.pyw")

    def _set_hooks(self, args: dict[str, Any]) -> Callable[[], str]:
        if self.demo:
            raise ValueError("demo")
        on = bool(args.get("on"))

        def work() -> str:  # pergunta a versão ao Claude Code, o que pode levar alguns segundos
            if on:
                claude_hooks.install()
            else:
                claude_hooks.uninstall()
            return claude_hooks.status()

        return work

    def _refresh(self) -> None:
        if self.demo:
            self.demo.next_scene()
            return
        for provider in self.providers.values():
            provider.request_refresh()

    @staticmethod
    def _open(target: str) -> None:
        if not target.startswith("https://"):
            Path(target).mkdir(parents=True, exist_ok=True)
        os.startfile(target)

    def _page_ready(self, args: dict[str, Any]) -> None:
        page = str(args.get("page"))
        self._ready.add(page)
        applog(f"página pronta: {page} {str(args.get('info') or '')[:200]}")
        if self.options.selftest:
            if page == "pilula":
                self._open_settings()
            elif self._ready >= {"pilula", "ajustes"}:
                self.shutdown()

    # ---------------- Pílula ----------------

    def _place(self) -> None:
        hwnd = self._hwnds["pilula"]
        monitors = list_monitors()
        monitor = pick_monitor(monitors, self.cfg.monitor)
        if not monitor:
            return
        w, h = window_size(self.cfg.edge, monitor)
        x, y = edge_position(self.cfg.edge, self.cfg.position, monitor.work, (w, h))
        if self.options.offscreen:
            x = min(m.rect[0] for m in monitors) - w - 400
        user32.SetWindowPos(hwnd, HWND_TOPMOST, x, y, w, h, SWP_NOACTIVATE)
        page = self._pages.get("pilula")
        if page:
            page.fit()
            page.moved()
        self._zoom_fixes = 0

    def _reset_position(self) -> None:
        self._save(edge="right", position=0.5, monitor="")
        self.emit("edge", self.cfg.edge)
        self._place()

    def _click_through(self, on: bool) -> None:
        """Fora da pílula e do cartão, o clique passa para o que estiver embaixo."""
        hwnd, flags = self._hwnds["pilula"], WS_EX_LAYERED | WS_EX_TRANSPARENT
        current = user32.GetWindowLongPtrW(hwnd, GWL_EXSTYLE)
        wanted = current | flags if on else current & ~flags
        if wanted != current:
            user32.SetWindowLongPtrW(hwnd, GWL_EXSTYLE, wanted)
            user32.SetWindowPos(
                hwnd, None, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE | SWP_NOZORDER | SWP_NOACTIVATE | SWP_FRAMECHANGED
            )

    def _set_hot(self, args: dict[str, Any]) -> None:
        self._hot = hot_rects(args.get("rects"))
        self._expanded = bool(args.get("expanded"))
        if self._expanded:
            self.providers["antigravity"].request_hover_refresh()

    def _report_dpr(self, args: dict[str, Any]) -> None:
        """Corrige o zoom quando a página e o monitor discordam da escala."""
        monitor = pick_monitor(list_monitors(), self.cfg.monitor)
        page = self._pages.get("pilula")
        dpr = args.get("dpr")
        if not monitor or not page or not isinstance(dpr, (int, float)) or dpr <= 0:
            return
        target = monitor.scale / (dpr / self._zoom)
        wrong = abs(dpr - monitor.scale) > 0.02 and abs(target - self._zoom) > 0.01
        if wrong and 0.25 <= target <= 4.0 and self._zoom_fixes < 3:
            self._zoom_fixes += 1
            self._zoom = target
            page.set_zoom(target)

    def _start_drag(self) -> None:
        if not self._dragging:
            self._dragging = True
            threading.Thread(target=self._drag, daemon=True, name="arrastar").start()

    def _drag(self) -> None:
        moved = False
        hwnd = self._hwnds["pilula"]
        try:
            monitors = list_monitors()
            start, rect, now = wintypes.POINT(), wintypes.RECT(), wintypes.POINT()
            if not (monitors and user32.GetCursorPos(ctypes.byref(start)) and user32.GetWindowRect(hwnd, ctypes.byref(rect))):
                return
            w, h = rect.right - rect.left, rect.bottom - rect.top
            left, top = min(m.work[0] for m in monitors), min(m.work[1] for m in monitors)
            right = max(m.work[0] + m.work[2] for m in monitors)
            bottom = max(m.work[1] + m.work[3] for m in monitors)
            button = 0x02 if user32.GetSystemMetrics(23) else 0x01  # botões trocados para canhotos
            last = (rect.left, rect.top)
            while user32.GetAsyncKeyState(button) & 0x8000 and not self._stop.is_set():
                if user32.GetCursorPos(ctypes.byref(now)):
                    x = max(left - w + 80, min(right - 80, rect.left + now.x - start.x))
                    y = max(top - h + 80, min(bottom - 80, rect.top + now.y - start.y))
                    if (x, y) != last:
                        last, moved = (x, y), True
                        self.ui(lambda px=x, py=y: user32.SetWindowPos(
                            hwnd, None, px, py, 0, 0, SWP_NOSIZE | SWP_NOZORDER | SWP_NOACTIVATE))
                time.sleep(0.008)
            if moved:
                nearest = min(monitors, key=lambda m: rect_distance(m.rect, now.x, now.y))
                edge, position = nearest_edge(now.x, now.y, nearest.work)
                self.ui(lambda: self._drop(edge, position, nearest.name))
        finally:
            self._dragging = False
            self.emit("drag_end", moved)

    def _drop(self, edge: str, position: float, monitor: str) -> None:
        try:
            self._save(edge=edge, position=position, monitor=monitor)
        except OSError:
            self.cfg = replace(self.cfg, edge=edge, position=position, monitor=monitor)
        self.emit("edge", edge)
        self._place()

    # ---------------- Ajustes ----------------

    def _open_settings(self) -> None:
        hwnd = self._hwnds.get("ajustes") or self._create_settings()
        if self.options.offscreen:
            user32.ShowWindow(hwnd, SW_SHOWNOACTIVATE)
        else:
            user32.ShowWindow(hwnd, SW_RESTORE)
            user32.SetForegroundWindow(hwnd)
        page = self._pages.get("ajustes")
        if page:
            page.set_visible(True)
            page.emit("shown", None)
        else:
            self._create_page("ajustes", transparent=False)

    def _create_settings(self) -> int:
        """Nasce no primeiro uso, no mesmo monitor da pílula, e depois só se esconde."""
        monitors = list_monitors()
        monitor = pick_monitor(monitors, self.cfg.monitor)
        x, y, w, h = 120, 120, *SETTINGS_SIZE
        if monitor:
            ax, ay, aw, ah = monitor.work
            w, h = min(round(w * monitor.scale), aw), min(round(h * monitor.scale), ah)
            x, y = ax + (aw - w) // 2, ay + (ah - h) // 2
            if self.options.offscreen:
                x = min(m.rect[0] for m in monitors) - w - 400
        return self._create_window(
            "ajustes", tr(self.cfg.lang, "settings-title"), WS_EX_APPWINDOW, WS_OVERLAPPEDWINDOW, (x, y, w, h)
        )

    # ---------------- Bandeja ----------------

    def _tray_preview(self, args: dict[str, Any]) -> Optional[str]:
        chosen = config_store.provider_list(args.get("providers"))
        rgba = tray_gfx.tray_rgba(str(args.get("mode")), [self._left(pid) for pid in chosen])
        return tray_gfx.rgba_to_data_url(rgba) if rgba else None

    def _tray_tip(self, values: list[tuple[str, Optional[int]]]) -> str:
        lang = self.cfg.lang
        parts = [
            f"{provider_label(pid)}: {tr(lang, 'no-reading') if v is None else tr(lang, 'left', n=v)}" for pid, v in values
        ]
        return "\n".join([f"{APP_NAME} ({tr(lang, 'demo')})" if self.demo else APP_NAME, *parts])[:127]

    def _update_tray(self, force: bool = False) -> None:
        cfg = self.cfg
        visible = cfg.tray_visible and not self.options.offscreen
        values = [(pid, self._left(pid)) for pid in cfg.tray_providers]
        key = (visible, cfg.tray_mode, tuple(values), config_store.resolved_lang(cfg.lang))
        if key == self._tray_key and not force:
            return
        data = NOTIFYICONDATAW(cbSize=ctypes.sizeof(NOTIFYICONDATAW), hWnd=self._hwnds["central"], uID=1)
        if not visible:
            if self._tray_added:
                shell32.Shell_NotifyIconW(NIM_DELETE, ctypes.byref(data))
            self._tray_added, self._tray_key = False, key
            return
        rgba = tray_gfx.tray_rgba(cfg.tray_mode, [v for _, v in values])
        icon = tray_gfx.rgba_to_hicon(rgba) if rgba else None
        data.uFlags = 1 | 2 | 4  # mensagem, ícone e dica
        data.uCallbackMessage = WM_TRAY
        data.hIcon = icon or self._app_icon
        data.szTip = self._tray_tip(values)
        done = self._tray_added and shell32.Shell_NotifyIconW(NIM_MODIFY, ctypes.byref(data))
        done = done or shell32.Shell_NotifyIconW(NIM_ADD, ctypes.byref(data))
        self._tray_added = bool(done)
        self._tray_key = key if done else None  # sem barra de tarefas ainda: tenta de novo na próxima volta
        old, self._tray_icon = self._tray_icon, icon
        tray_gfx.destroy_hicon(old)

    def _tray_menu(self) -> None:
        lang = self.cfg.lang
        actions = (
            ("settings", self._open_settings), ("next-scene" if self.demo else "refresh", self._refresh),
            ("", None), ("quit", self.shutdown),
        )
        menu = user32.CreatePopupMenu()
        for i, (key, _) in enumerate(actions, 1):
            user32.AppendMenuW(menu, 0 if key else 0x800, i, tr(lang, key) if key else None)
        point = wintypes.POINT()
        user32.GetCursorPos(ctypes.byref(point))
        user32.SetForegroundWindow(self._hwnds["central"])  # sem isso o menu não some ao clicar fora
        chosen = user32.TrackPopupMenu(menu, 0x100 | 0x80 | 0x2, point.x, point.y, 0, self._hwnds["central"], None)
        user32.DestroyMenu(menu)
        if chosen:
            actions[chosen - 1][1]()

    # ---------------- Janelas ----------------

    def _on_window_message(self, hwnd: int, msg: int, wp: int, lp: int) -> int:
        try:
            if self._handle_message(hwnd, msg, wp, lp):
                return 0
        except Exception as exc:
            applog(f"mensagem {msg:#x} falhou: {type(exc).__name__}: {exc}")
        return user32.DefWindowProcW(hwnd, msg, wp, lp)

    def _handle_message(self, hwnd: int, msg: int, wp: int, lp: int) -> bool:
        if hwnd == self._hwnds.get("central"):
            if msg == WM_RUN:
                self._drain()
            elif msg == WM_TRAY:
                if lp & 0xFFFF in (WM_LBUTTONUP, WM_RBUTTONUP):
                    self._tray_menu()
            elif msg == WM_SHOW_SETTINGS:
                self._open_settings()
            elif msg == WM_QUIT_APP:
                self.shutdown()
            elif msg == aviso.WM_COPYDATA:
                notice = aviso.unpack(lp)
                if notice and notice[0] in activity_watch.EVENTS:
                    self._on_hook(*notice)
            elif msg == self._taskbar_created:
                self._tray_added = False
                self._update_tray(force=True)
            else:
                return False
            return True
        name = next((n for n, h in self._hwnds.items() if h == hwnd), "")
        page = self._pages.get(name)
        if msg == WM_SIZE and page:
            page.fit()
            return True
        if msg == WM_CLOSE:
            if name == "ajustes":
                user32.ShowWindow(hwnd, SW_HIDE)
                if page:
                    page.set_visible(False)
            return True  # a pílula só fecha pelo menu da bandeja
        if msg == WM_DPICHANGED and name == "ajustes":
            r = ctypes.cast(lp, ctypes.POINTER(wintypes.RECT)).contents
            user32.SetWindowPos(hwnd, None, r.left, r.top, r.right - r.left, r.bottom - r.top, SWP_NOZORDER | SWP_NOACTIVATE)
            return True
        return False

    def _create_window(self, name: str, title: str, ex_style: int, style: int, area: tuple[int, int, int, int]) -> int:
        instance = kernel32.GetModuleHandleW(None)
        class_name = f"LimitesDasIAs.{name.capitalize()}{self.options.suffix}"
        icon_file = str(self.assets / "icone.ico")
        big, small = (
            user32.LoadImageW(None, icon_file, 1, user32.GetSystemMetrics(m), user32.GetSystemMetrics(m), 0x10)
            for m in (11, 49)
        )
        self._app_icon = small
        user32.RegisterClassExW(ctypes.byref(WNDCLASSEXW(
            cbSize=ctypes.sizeof(WNDCLASSEXW), lpfnWndProc=self._wndproc, hInstance=instance, hIcon=big, hIconSm=small,
            hCursor=user32.LoadCursorW(None, ctypes.c_void_p(32512)), lpszClassName=class_name,
        )))
        hwnd = user32.CreateWindowExW(ex_style, class_name, title, style, *area, None, None, instance, None)
        if not hwnd:
            raise ctypes.WinError(ctypes.get_last_error())
        self._hwnds[name] = hwnd
        return hwnd

    def _create_pill(self) -> None:
        hwnd = self._create_window(
            "pilula", APP_NAME, WS_EX_TOOLWINDOW | WS_EX_TOPMOST | WS_EX_NOACTIVATE, WS_POPUP, (0, 0, 384, 520)
        )
        # Uma região vazia liga a transparência por ponto, sem desfocar o que está atrás.
        region = gdi32.CreateRectRgn(0, 0, -1, -1)
        dwmapi.DwmEnableBlurBehindWindow(hwnd, ctypes.byref(DWM_BLURBEHIND(dwFlags=3, fEnable=1, hRgnBlur=region)))
        gdi32.DeleteObject(region)
        self._click_through(True)
        self._create_page("pilula", transparent=True)

    def _create_page(self, name: str, *, transparent: bool) -> None:
        page = WebViewHost(
            self.loader, self._hwnds[name], config_store.webview_dir(), transparent=transparent,
            on_command=self._command, post=self.ui, on_failure=self._webview_failed,
        )
        self._pages[name] = page
        page.open((self.root / "limites" / "ui" / f"{name}.html").as_uri())

    def _webview_failed(self, reason: str) -> None:
        applog(f"webview2: {reason}")
        if self.exit_code:
            return
        self.exit_code = 1
        if not self.options.offscreen:
            self.ui(lambda: _warn_no_webview(self.cfg.lang))
        self.ui(self.shutdown)

    def _apply_visibility(self) -> None:
        on = self.cfg.pill_visible
        user32.ShowWindow(self._hwnds["pilula"], SW_SHOWNOACTIVATE if on else SW_HIDE)
        self._pages["pilula"].set_visible(on)
        if on:
            self._place()

    def _watch(self) -> None:
        """Acompanha o ponteiro, a ordem das janelas, os monitores e a idade das leituras."""
        hwnd = self._hwnds["pilula"]
        rect, cursor = wintypes.RECT(), wintypes.POINT()
        through: Optional[bool] = True
        outside, tick, paused = 0, 0, False
        monitors = list_monitors()
        while not self._stop.wait(WATCHDOG_MS / 1000):
            tick += 1
            if user32.GetWindowRect(hwnd, ctypes.byref(rect)) and user32.GetCursorPos(ctypes.byref(cursor)):
                size = (rect.right - rect.left, rect.bottom - rect.top)
                inside = cursor_in_hot(self._hot, cursor.x - rect.left, cursor.y - rect.top, size)
                if through is inside:
                    through = not inside
                    self.ui(lambda on=through: self._click_through(on))
                outside = 0 if inside or not self._expanded else outside + 1
                if outside >= LEAVE_MS // WATCHDOG_MS:
                    outside, self._expanded = 0, False
                    self.emit("pointer_left")
            if tick % 20 == 0:
                # Com jogo ou vídeo em tela cheia, os visuais param. Repete a cada 10 s, porque a página pode
                # não estar pronta no primeiro aviso.
                full = fullscreen_in_front()
                if full != paused or (full and tick % 200 == 0):
                    paused = full
                    self.emit("pausa", full)
            if self._dragging:
                continue
            if tick % 20 == 0 and not self.options.offscreen:
                self.ui(lambda: user32.SetWindowPos(
                    hwnd, HWND_TOPMOST, 0, 0, 0, 0, SWP_NOMOVE | SWP_NOSIZE | SWP_NOACTIVATE))
            if tick % 40 == 0:
                self.ui(self._update_tray)
                now = list_monitors()
                if now != monitors:
                    monitors = now
                    self.ui(self._place)

    # ---------------- Vida do programa ----------------

    def run(self) -> int:
        user32.SetProcessDpiAwarenessContext(ctypes.c_void_p(-4))  # nítido em cada monitor
        shell32.SetCurrentProcessExplicitAppUserModelID(f"LimitesDasIAs{self.options.suffix}")
        ole32.OleInitialize(None)
        applog(f"{APP_NAME} {APP_VERSION} aberto{', demonstração' if self.demo else ''}")
        self._create_window("central", APP_NAME, 0, 0, (0, 0, 0, 0))
        self._create_pill()
        self._apply_visibility()
        self._update_tray(force=True)

        if self.demo:
            self.demo.start(self._stop)
        else:
            for provider in self.providers.values():
                provider.start(self._stop)
            ActivityMonitor(self.store, lambda: self.cfg.show_sessions, self._emit_state).start(self._stop)
        threading.Thread(target=self._watch, daemon=True, name="vigia").start()
        if self.options.close_after > 0:
            self._later(self.options.close_after, self.shutdown)
        if self.options.selftest:
            self._later(60, self._selftest_expired)

        message = wintypes.MSG()
        while user32.GetMessageW(ctypes.byref(message), None, 0, 0) > 0:
            user32.TranslateMessage(ctypes.byref(message))
            user32.DispatchMessageW(ctypes.byref(message))
        return self.exit_code

    def _later(self, seconds: float, action: Callable[[], None]) -> None:
        timer = threading.Timer(seconds, lambda: self.ui(action))
        timer.daemon = True
        timer.start()

    def _selftest_expired(self) -> None:
        applog(f"autoteste: só responderam {sorted(self._ready)}")
        self.exit_code = 1
        self.shutdown()

    def shutdown(self) -> None:
        if self._stop.is_set():
            return
        self._stop.set()
        if self._tray_added:
            data = NOTIFYICONDATAW(cbSize=ctypes.sizeof(NOTIFYICONDATAW), hWnd=self._hwnds["central"], uID=1)
            shell32.Shell_NotifyIconW(NIM_DELETE, ctypes.byref(data))
        tray_gfx.destroy_hicon(self._tray_icon)
        for page in self._pages.values():
            page.close()
        applog(f"{APP_NAME} fechado")
        for hwnd in list(self._hwnds.values()):
            user32.DestroyWindow(hwnd)
        user32.PostQuitMessage(self.exit_code)


def _warn_no_webview(lang: str) -> None:
    user32.MessageBoxW(None, tr(lang, "no-webview"), APP_NAME, 0x30)


def start(root: Path, options: Options) -> int:
    config_store.set_demo(options.demo)
    if not claim_instance(options.suffix):
        show_running_settings(options.suffix)
        return 0
    app = App(root, options)
    runtime = webview_runtime_version(app.loader)
    if not runtime:
        applog("webview2: não está instalado neste Windows")
        if not options.offscreen:
            _warn_no_webview(app.cfg.lang)
        return 3
    applog(f"webview2: {runtime}")
    return app.run()
