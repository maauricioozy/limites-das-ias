"""Ícone da bandeja desenhado na hora (números ou barras) e símbolos dos três serviços."""

from __future__ import annotations

import base64
import ctypes
import struct
import zlib
from ctypes import wintypes
from pathlib import Path
from typing import Optional

from .config_store import LOW_LEFT, PROVIDER_IDS

SIZE = 32
GLYPH_W = 5
GLYPH_H = 7
MAX_NUMBER_ROWS = 2

# Algarismos de 5 por 7 pontos, desenhados em dobro: continuam legíveis no tamanho da bandeja.
FONT = (
    (0b01110, 0b10001, 0b10011, 0b10101, 0b11001, 0b10001, 0b01110),  # 0
    (0b00100, 0b01100, 0b00100, 0b00100, 0b00100, 0b00100, 0b01110),  # 1
    (0b01110, 0b10001, 0b00001, 0b00010, 0b00100, 0b01000, 0b11111),  # 2
    (0b11111, 0b00010, 0b00100, 0b00010, 0b00001, 0b10001, 0b01110),  # 3
    (0b00010, 0b00110, 0b01010, 0b10010, 0b11111, 0b00010, 0b00010),  # 4
    (0b11111, 0b10000, 0b11110, 0b00001, 0b00001, 0b10001, 0b01110),  # 5
    (0b00110, 0b01000, 0b10000, 0b11110, 0b10001, 0b10001, 0b01110),  # 6
    (0b11111, 0b00001, 0b00010, 0b00100, 0b01000, 0b01000, 0b01000),  # 7
    (0b01110, 0b10001, 0b10001, 0b01110, 0b10001, 0b10001, 0b01110),  # 8
    (0b01110, 0b10001, 0b10001, 0b01111, 0b00001, 0b00010, 0b01100),  # 9
)
WHITE = (0xFF, 0xFF, 0xFF)
GRAY = (0x80, 0x80, 0x80)

Rgb = tuple[int, int, int]


def band_color(left: int) -> Rgb:
    if left > 50:
        return (0x4F, 0xC9, 0x8A)
    return (0xE0, 0xA6, 0x36) if left > LOW_LEFT else (0xF0, 0x64, 0x4F)


def _fill(buf: bytearray, x0: int, y0: int, w: int, h: int, rgb: Rgb, alpha: int = 255) -> None:
    for y in range(max(0, y0), min(SIZE, y0 + h)):
        for x in range(max(0, x0), min(SIZE, x0 + w)):
            i = (y * SIZE + x) * 4
            buf[i:i + 4] = bytes((*rgb, alpha))


def _draw_number(buf: bytearray, value: Optional[int], top: int, scale: int = 2) -> None:
    if value is None:
        width = GLYPH_W * scale
        _fill(buf, (SIZE - width) // 2 & ~1, top + GLYPH_H * scale // 2 & ~1, width, scale, GRAY, 200)
        return
    digits = str(value)
    gap = 0 if len(digits) >= 3 else 2
    x = max(0, SIZE - len(digits) * GLYPH_W * scale - (len(digits) - 1) * gap) // 2 & ~1
    for d in digits:
        for row, bits in enumerate(FONT[int(d)]):
            for col in range(GLYPH_W):
                if bits & (1 << (GLYPH_W - 1 - col)):
                    _fill(buf, x + col * scale, top + row * scale, scale, scale, WHITE)
        x += GLYPH_W * scale + gap


def numbers_rgba(values: list[Optional[int]]) -> bytes:
    """Um número com barra embaixo, ou dois números empilhados com um traço da cor da faixa."""
    buf = bytearray(SIZE * SIZE * 4)
    values = [None if v is None else min(100, max(0, int(v))) for v in values[:MAX_NUMBER_ROWS]] or [None]
    if len(values) == 1:
        v = values[0]
        _draw_number(buf, v, (SIZE - GLYPH_H * 2) // 2 - 2 & ~1)
        if v is not None:
            _fill(buf, 0, SIZE - 6, SIZE, 4, band_color(v), 60)
            _fill(buf, 0, SIZE - 6, SIZE * v // 100 & ~1, 4, band_color(v))
    else:
        for row, v in enumerate(values):
            _draw_number(buf, v, row * 16)
            if v is not None:
                _fill(buf, 2, row * 16 + GLYPH_H * 2, SIZE - 4, 2, band_color(v))
    return bytes(buf)


def bars_rgba(values: list[Optional[int]]) -> bytes:
    buf = bytearray(SIZE * SIZE * 4)
    n = max(1, len(values))
    gap = 1 if n > 1 else 0
    width = (SIZE - gap * (n - 1)) // n
    left_margin = (SIZE - width * n - gap * (n - 1)) // 2
    for i, v in enumerate(values):
        x = left_margin + i * (width + gap)
        if v is None:
            _fill(buf, x, 0, width, SIZE, GRAY, 35)
            continue
        v = min(100, max(0, int(v)))
        height = SIZE * v // 100
        _fill(buf, x, 0, width, SIZE, band_color(v), 45)
        _fill(buf, x, SIZE - height, width, height, band_color(v))
    return bytes(buf)


def tray_rgba(mode: str, values: list[Optional[int]]) -> Optional[bytes]:
    """None quer dizer: mostrar o ícone do próprio app."""
    if not values or mode not in ("numbers", "bars"):
        return None
    return numbers_rgba(values) if mode == "numbers" else bars_rgba(values)


def png_bytes(rgba: bytes, size: int = SIZE) -> bytes:
    def chunk(kind: bytes, data: bytes) -> bytes:
        return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data))

    rows = b"".join(b"\0" + rgba[y * size * 4:(y + 1) * size * 4] for y in range(size))
    header = struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0)
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", header) + chunk(b"IDAT", zlib.compress(rows, 9)) + chunk(b"IEND", b"")


def rgba_to_data_url(rgba: bytes, size: int = SIZE) -> str:
    return "data:image/png;base64," + base64.b64encode(png_bytes(rgba, size)).decode("ascii")


# ---------------- Ícone do Windows a partir dos pontos ----------------


class _BitmapInfoHeader(ctypes.Structure):
    _fields_ = [
        ("biSize", wintypes.DWORD),
        ("biWidth", wintypes.LONG),
        ("biHeight", wintypes.LONG),
        ("biPlanes", wintypes.WORD),
        ("biBitCount", wintypes.WORD),
        ("biCompression", wintypes.DWORD),
        ("biSizeImage", wintypes.DWORD),
        ("biXPelsPerMeter", wintypes.LONG),
        ("biYPelsPerMeter", wintypes.LONG),
        ("biClrUsed", wintypes.DWORD),
        ("biClrImportant", wintypes.DWORD),
    ]


class _IconInfo(ctypes.Structure):
    _fields_ = [
        ("fIcon", wintypes.BOOL),
        ("xHotspot", wintypes.DWORD),
        ("yHotspot", wintypes.DWORD),
        ("hbmMask", wintypes.HBITMAP),
        ("hbmColor", wintypes.HBITMAP),
    ]


_gdi32 = ctypes.WinDLL("gdi32", use_last_error=True)
_user32 = ctypes.WinDLL("user32", use_last_error=True)
_gdi32.CreateDIBSection.argtypes = [
    wintypes.HDC, ctypes.POINTER(_BitmapInfoHeader), wintypes.UINT, ctypes.POINTER(ctypes.c_void_p),
    wintypes.HANDLE, wintypes.DWORD,
]
_gdi32.CreateDIBSection.restype = wintypes.HBITMAP
_gdi32.CreateBitmap.argtypes = [ctypes.c_int, ctypes.c_int, wintypes.UINT, wintypes.UINT, ctypes.c_void_p]
_gdi32.CreateBitmap.restype = wintypes.HBITMAP
_gdi32.DeleteObject.argtypes = [wintypes.HGDIOBJ]
_gdi32.DeleteObject.restype = wintypes.BOOL
_user32.CreateIconIndirect.argtypes = [ctypes.POINTER(_IconInfo)]
_user32.CreateIconIndirect.restype = wintypes.HICON
_user32.DestroyIcon.argtypes = [wintypes.HICON]
_user32.DestroyIcon.restype = wintypes.BOOL


def rgba_to_hicon(rgba: bytes, size: int = SIZE) -> Optional[int]:
    if len(rgba) != size * size * 4:
        return None
    bgra = bytearray(rgba)
    bgra[0::4], bgra[2::4] = rgba[2::4], rgba[0::4]
    header = _BitmapInfoHeader(
        biSize=ctypes.sizeof(_BitmapInfoHeader), biWidth=size, biHeight=-size, biPlanes=1, biBitCount=32
    )
    bits = ctypes.c_void_p()
    color = _gdi32.CreateDIBSection(None, ctypes.byref(header), 0, ctypes.byref(bits), None, 0)
    if not color or not bits.value:
        return None
    mask = _gdi32.CreateBitmap(size, size, 1, 1, bytes(size * size // 8))
    try:
        ctypes.memmove(bits.value, bytes(bgra), len(bgra))
        return _user32.CreateIconIndirect(ctypes.byref(_IconInfo(fIcon=1, hbmMask=mask, hbmColor=color))) or None
    finally:
        _gdi32.DeleteObject(color)
        if mask:
            _gdi32.DeleteObject(mask)


def destroy_hicon(hicon: Optional[int]) -> None:
    if hicon:
        _user32.DestroyIcon(hicon)


# ---------------- Símbolos dos serviços ----------------


def collect_glyphs(assets_dir: Path) -> dict[str, str]:
    """Os SVG que vêm com o app. A origem e a licença estão em assets/glyphs/NOTICE.md."""
    return {pid: (assets_dir / "glyphs" / f"{pid}.svg").read_text(encoding="utf-8") for pid in PROVIDER_IDS}
