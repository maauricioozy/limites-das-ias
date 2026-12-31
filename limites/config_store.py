"""Configuração, registro em arquivo, idioma e escolha do número que cada medidor mostra."""

from __future__ import annotations

import ctypes
import json
import os
import shutil
import threading
import time
from dataclasses import asdict, dataclass, field
from pathlib import Path
from typing import Any, Optional

from . import __version__

APP_ID = "limites-das-ias"
APP_NAME = "Limites das IAs"
APP_VERSION = __version__
DATA_ENV = "LIMITES_DADOS"

SCALE_MIN = 0.40
SCALE_MAX = 1.00
LOW_LEFT = 20  # a partir daqui o painel avisa que o saldo está acabando
FRESH_MS = 900_000  # leitura mais velha que isso não é mostrada como atual

THEMES = (
    "mare", "luar", "aquario", "ima", "duna", "aurora", "soda", "emblema",
    "origami", "giro", "jardim", "arcade", "vitral", "neve", "vinil", "lava",
    "pisca", "enfeite", "quasar", "foguete", "donut",
    "holograma", "chip", "escudo", "neon", "prisma",
    "nanquim", "voo", "perola", "marmore", "seda", "cromo",
    "orbita", "tempestade", "nevoa", "calibre", "dragao",
    "eclipse", "hanami", "pulso", "gota", "farol",
    "shinobi", "esferas", "corsario", "nitro", "salto", "lumina",
    "clutch", "bioma", "aereo", "poente", "nordico",
    "dobra", "avesso", "ambar", "dalgona", "escolha",
    "teia", "vigilia", "forja", "tridente", "arcano",
)
PROVIDER_IDS = ("claude", "codex", "antigravity")
LANGS = ("pt", "en")

_LOG_LOCK = threading.Lock()
_COUNTER_LOCK = threading.Lock()
_WRITE_COUNTER = 0
_LOAD_DEGRADED = False
_DEMO = False


# ---------------- Pastas ----------------


def set_demo(on: bool) -> None:
    """A demonstração guarda as próprias escolhas, sem tocar na configuração de verdade."""
    global _DEMO
    _DEMO = on


def _root_dir() -> Path:
    custom = os.environ.get(DATA_ENV, "").strip()
    if custom:
        return Path(custom)
    appdata = os.environ.get("APPDATA")
    base = Path(appdata) if appdata else Path.home() / "AppData" / "Roaming"
    return base / APP_ID


def data_dir() -> Path:
    root = _root_dir()
    return root / "demonstracao" if _DEMO else root


def webview_dir() -> Path:
    """Perfil do WebView2. Fica fora da pasta de configuração porque é só cache."""
    if os.environ.get(DATA_ENV, "").strip():
        return data_dir() / "webview"
    local = os.environ.get("LOCALAPPDATA")
    base = (Path(local) if local else Path.home() / "AppData" / "Local") / APP_ID
    return base / ("webview-demonstracao" if _DEMO else "webview")


def config_path() -> Path:
    return data_dir() / "config.json"


def claude_home() -> Path:
    """Pasta do Claude Code. CLAUDE_CONFIG_DIR é a variável dele para quem a mudou de lugar."""
    return Path(os.environ.get("CLAUDE_CONFIG_DIR") or Path.home() / ".claude")


def codex_home() -> Path:
    return Path(os.environ.get("CODEX_HOME") or Path.home() / ".codex")


def applog(line: str) -> None:
    log = data_dir() / "registro.txt"
    with _LOG_LOCK:
        try:
            log.parent.mkdir(parents=True, exist_ok=True)
            if log.is_file() and log.stat().st_size > 512 * 1024:
                log.replace(log.with_name("registro-anterior.txt"))
            stamp = time.strftime("%Y-%m-%d %H:%M:%S")
            with open(log, "a", encoding="utf-8", errors="replace") as f:
                f.write(f"[{stamp}] {line}\n")
        except OSError:
            pass


# ---------------- Gravação segura ----------------


def atomic_write_bytes(dest: Path, data: bytes) -> None:
    """Grava ao lado e só então troca: uma queda no meio nunca deixa o arquivo pela metade."""
    global _WRITE_COUNTER
    dest.parent.mkdir(parents=True, exist_ok=True)
    with _COUNTER_LOCK:
        _WRITE_COUNTER += 1
        serial = _WRITE_COUNTER
    tmp = dest.with_name(f"{dest.name}.tmp.{os.getpid()}.{int(time.time() * 1000)}.{serial}")
    try:
        with open(tmp, "xb") as f:
            f.write(data)
            f.flush()
            os.fsync(f.fileno())
        os.replace(tmp, dest)
    except BaseException:
        tmp.unlink(missing_ok=True)
        raise


def atomic_write_json(dest: Path, obj: Any) -> None:
    atomic_write_bytes(dest, json.dumps(obj, indent=2, ensure_ascii=False).encode("utf-8"))


# ---------------- Configuração ----------------


@dataclass
class Config:
    lang: str = "auto"
    theme: str = "mare"
    scale: float = 1.0
    edge: str = "right"
    position: float = 0.5
    monitor: str = ""
    pill_visible: bool = True
    pill_providers: list[str] = field(default_factory=list)  # vazio mostra todos
    tray_visible: bool = True
    tray_mode: str = "numbers"
    tray_providers: list[str] = field(default_factory=lambda: ["claude", "codex"])
    antigravity_limit: str = "automatic"
    antigravity_model: str = "gemini"
    show_sessions: bool = False

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


_CHOICES = {
    "lang": ("auto", *LANGS),
    "theme": THEMES,
    "edge": ("right", "left", "top", "bottom"),
    "tray_mode": ("numbers", "bars", "off"),
    "antigravity_limit": ("automatic", "5h", "weekly"),
    "antigravity_model": ("gemini", "3p"),
}
_FLAGS = ("pill_visible", "tray_visible", "show_sessions")


def is_load_degraded() -> bool:
    return _LOAD_DEGRADED


def provider_list(raw: Any) -> list[str]:
    """Só nomes conhecidos, na ordem escolhida e sem repetir."""
    if not isinstance(raw, (list, tuple)):
        return []
    return list(dict.fromkeys(p for p in raw if isinstance(p, str) and p in PROVIDER_IDS))


def _clamp(raw: Any, low: float, high: float, default: float) -> float:
    if isinstance(raw, bool) or not isinstance(raw, (int, float)) or raw != raw:
        return default
    return max(low, min(high, float(raw)))


def config_from(raw: dict[str, Any]) -> Config:
    """Valor desconhecido volta ao padrão, sem derrubar o restante da configuração."""
    cfg = Config()
    for name, allowed in _CHOICES.items():
        if raw.get(name) in allowed:
            setattr(cfg, name, raw[name])
    for name in _FLAGS:
        if isinstance(raw.get(name), bool):
            setattr(cfg, name, raw[name])
    if isinstance(raw.get("monitor"), str):
        cfg.monitor = raw["monitor"]
    cfg.scale = _clamp(raw.get("scale"), SCALE_MIN, SCALE_MAX, cfg.scale)
    cfg.position = _clamp(raw.get("position"), 0.0, 1.0, cfg.position)
    if "pill_providers" in raw:
        cfg.pill_providers = provider_list(raw["pill_providers"])
    if "tray_providers" in raw:
        cfg.tray_providers = provider_list(raw["tray_providers"])
    if not cfg.pill_visible and not cfg.tray_visible:
        cfg.tray_visible = True  # sem os dois não haveria como abrir os ajustes
    return cfg


def load_config(path: Optional[Path] = None) -> Config:
    global _LOAD_DEGRADED
    source = path or config_path()
    _LOAD_DEGRADED = False
    try:
        text = source.read_text(encoding="utf-8-sig")
    except FileNotFoundError:
        return Config()
    except OSError as exc:
        _LOAD_DEGRADED = True
        applog(f"config: leitura falhou ({exc}), usando o padrão sem gravar por cima")
        return Config()
    try:
        raw = json.loads(text)
        if not isinstance(raw, dict):
            raise ValueError("a raiz não é um objeto")
    except ValueError as exc:
        _LOAD_DEGRADED = True
        backup = source.with_name(f"config.json.ilegivel-{int(time.time())}")
        try:
            shutil.copy2(source, backup)
        except OSError:
            pass
        applog(f"config: arquivo ilegível ({exc}), cópia em {backup.name}, usando o padrão")
        return Config()
    return config_from(raw)


def save_config(cfg: Config, path: Optional[Path] = None) -> bool:
    global _LOAD_DEGRADED
    try:
        atomic_write_json(path or config_path(), cfg.to_dict())
    except OSError as exc:
        applog(f"config: gravação falhou: {exc}")
        return False
    _LOAD_DEGRADED = False
    return True


# ---------------- Idioma ----------------


def resolve_auto_lang() -> str:
    """Segue o idioma das telas do Windows, que pode ser outro que não o do formato de data e número."""
    try:
        return "pt" if ctypes.windll.kernel32.GetUserDefaultUILanguage() & 0x3FF == 0x16 else "en"
    except (AttributeError, OSError):
        return "en"


def resolved_lang(raw: str) -> str:
    return raw if raw in LANGS else resolve_auto_lang()


def is_24h_pattern(pattern: str) -> bool:
    return any("H" in part for part in pattern.split("'")[::2])


def clock_24h() -> bool:
    """Segue o relógio do Windows: 14:30 ou 2:30 PM."""
    try:
        buf = ctypes.create_unicode_buffer(80)
        if ctypes.windll.kernel32.GetLocaleInfoEx(None, 0x0079, buf, len(buf)) > 0:  # LOCALE_SSHORTTIME
            return is_24h_pattern(buf.value)
    except (AttributeError, OSError):
        pass
    return True


_TEXT = {
    "pt": {
        "settings": "Ajustes…",
        "refresh": "Atualizar agora",
        "next-scene": "Próxima cena da demonstração",
        "quit": "Fechar",
        "left": "restam {n}%",
        "no-reading": "sem leitura",
        "settings-title": "Ajustes do Limites das IAs",
        "demo": "demonstração",
        "did-not-open": "O painel não abriu. O motivo está em:\n{path}",
        "no-webview": (
            "O Limites das IAs desenha a tela com o Microsoft Edge WebView2, que não foi encontrado neste computador.\n\n"
            "Baixe o \"Evergreen Bootstrapper\" em https://developer.microsoft.com/microsoft-edge/webview2 "
            "e abra o Limites das IAs de novo."
        ),
    },
    "en": {
        "settings": "Settings…",
        "refresh": "Refresh now",
        "next-scene": "Next demo scene",
        "quit": "Quit",
        "left": "{n}% left",
        "no-reading": "no reading",
        "settings-title": "Limites das IAs settings",
        "demo": "demo",
        "did-not-open": "The panel did not open. The reason is in:\n{path}",
        "no-webview": (
            "Limites das IAs draws its screen with Microsoft Edge WebView2, which was not found on this computer.\n\n"
            "Download the \"Evergreen Bootstrapper\" from https://developer.microsoft.com/microsoft-edge/webview2 "
            "and open Limites das IAs again."
        ),
    },
}


def tr(lang: str, key: str, **values: Any) -> str:
    return _TEXT[resolved_lang(lang)][key].format(**values)


def provider_label(pid: str) -> str:
    return {"codex": "Codex", "antigravity": "Antigravity"}.get(pid, "Claude")


# ---------------- Qual janela vira o número do medidor ----------------


def _tightest(windows: list[dict[str, Any]]) -> Optional[dict[str, Any]]:
    """A janela mais gasta. No empate, a de nome menor, para o número não ficar alternando."""
    return min(windows, key=lambda w: (-float(w.get("used", 0.0)), str(w.get("id", "")))) if windows else None


def lane_family(w: dict[str, Any]) -> str:
    wid = str(w.get("id", "")).lower()
    if wid.startswith("gemini"):
        return "gemini"
    if wid.startswith(("3p", "claude")):
        return "3p"
    return ""


def lane_is(w: dict[str, Any], limit: str) -> bool:
    text = f"{w.get('id', '')} {w.get('label', '')}".lower()
    if limit == "weekly":
        return "weekly" in text
    return any(k in text for k in ("5h", "5-hour", "five hour", "five-hour", "hourly", "session"))


def antigravity_lane(windows: list[dict[str, Any]], limit: str, model: str) -> Optional[dict[str, Any]]:
    lanes = [w for w in windows if lane_family(w) == model] or windows
    wanted = "weekly" if limit == "automatic" else limit
    return (
        _tightest([w for w in lanes if lane_is(w, wanted)])
        or _tightest([w for w in lanes if float(w.get("used", 0.0)) < 1.0])
        or _tightest(lanes)
        or (lanes[0] if lanes else None)
    )


def ring_window(
    provider: str, windows: list[dict[str, Any]], antigravity_limit: str, antigravity_model: str
) -> Optional[dict[str, Any]]:
    if provider == "claude":
        weekly = [w for w in windows if str(w.get("id", "")).startswith("weekly")]
        if any(w.get("id") == "weekly_all" for w in weekly):
            return _tightest(weekly)
        return next((w for w in windows if w.get("id") == "session"), None)
    if provider == "codex":
        return _tightest([w for w in windows if lane_is(w, "weekly")]) or (windows[0] if windows else None)
    return antigravity_lane(windows, antigravity_limit, antigravity_model)


def left_pct(
    snapshot: dict[str, Any], provider: str, antigravity_limit: str, antigravity_model: str
) -> Optional[int]:
    """Quanto resta, de 0 a 100. Leitura velha, vencida ou com falha devolve None, nunca um palpite."""
    now = int(time.time() * 1000)
    if snapshot.get("status") != "ok" or not 0 <= now - (snapshot.get("fetched_at") or 0) < FRESH_MS:
        return None
    w = ring_window(provider, snapshot.get("windows", []), antigravity_limit, antigravity_model)
    if not w or w.get("resets_at") and w["resets_at"] <= now:
        return None
    return 100 - round(max(0.0, min(1.0, float(w.get("used", 0.0)))) * 100)
