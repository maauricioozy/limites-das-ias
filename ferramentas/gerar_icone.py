"""Desenha o ícone do app: três tubos com níveis diferentes, nas cores das três ferramentas.

    python ferramentas/gerar_icone.py        grava limites/assets/icone.ico e docs/icone.png

Só usa a biblioteca padrão do Python. O mesmo desenho aparece em SVG no topo de limites/ui/ajustes.html.
"""

from __future__ import annotations

import struct
import zlib
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ICO_SIZES = (16, 20, 24, 32, 40, 48, 64, 256)
PNG_SIZE = 512
SAMPLES = 8  # pontos medidos por lado de cada pixel, para a borda sair lisa

BACK = (0x14, 0x1C, 0x2E)
EMPTY = (0x37, 0x3E, 0x4D)
TUBES = (  # em um quadro de 64 pontos: esquerda, altura em que o líquido começa, cor
    (11.0, 23.5, (0xF6, 0x87, 0x19)),
    (26.5, 34.0, (0x24, 0x7D, 0xE7)),
    (42.0, 12.0, (0x00, 0xA4, 0x89)),
)
WIDTH, TOP, BOTTOM = 11.0, 12.0, 52.0


def in_round_rect(x: float, y: float, left: float, top: float, right: float, bottom: float, radius: float) -> bool:
    if not (left <= x <= right and top <= y <= bottom):
        return False
    dx = max(left + radius - x, 0.0, x - (right - radius))
    dy = max(top + radius - y, 0.0, y - (bottom - radius))
    return dx * dx + dy * dy <= radius * radius


def color_at(x: float, y: float, radius: float) -> tuple[int, int, int, int]:
    if not in_round_rect(x, y, 0, 0, 64, 64, radius):
        return 0, 0, 0, 0
    for left, level, color in TUBES:
        if in_round_rect(x, y, left, TOP, left + WIDTH, BOTTOM, WIDTH / 2):
            return (*(color if y >= level else EMPTY), 255)
    return (*BACK, 255)


def draw(size: int) -> bytes:
    """RGBA, de cima para baixo."""
    out = bytearray()
    radius = 15.0 if size > 24 else 12.0  # cantos menos redondos nos tamanhos pequenos
    step = 64 / size / SAMPLES
    total = SAMPLES * SAMPLES
    for py in range(size):
        for px in range(size):
            r = g = b = a = 0
            for sy in range(SAMPLES):
                for sx in range(SAMPLES):
                    cr, cg, cb, ca = color_at((px * SAMPLES + sx + 0.5) * step, (py * SAMPLES + sy + 0.5) * step, radius)
                    if ca:
                        r, g, b, a = r + cr, g + cg, b + cb, a + 1
            out += bytes((round(r / a), round(g / a), round(b / a), round(255 * a / total))) if a else b"\0\0\0\0"
    return bytes(out)


def png(rgba: bytes, size: int) -> bytes:
    def chunk(kind: bytes, data: bytes) -> bytes:
        return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data))

    rows = b"".join(b"\0" + rgba[i * size * 4:(i + 1) * size * 4] for i in range(size))
    header = struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0)
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", header) + chunk(b"IDAT", zlib.compress(rows, 9)) + chunk(b"IEND", b"")


def ico(images: list[tuple[int, bytes]]) -> bytes:
    offset = 6 + 16 * len(images)
    header, body = struct.pack("<HHH", 0, 1, len(images)), b""
    for size, data in images:
        header += struct.pack("<BBBBHHII", size % 256, size % 256, 0, 0, 1, 32, len(data), offset + len(body))
        body += data
    return header + body


def main() -> None:
    icon = ROOT / "limites" / "assets" / "icone.ico"
    icon.write_bytes(ico([(size, png(draw(size), size)) for size in ICO_SIZES]))
    picture = ROOT / "docs" / "icone.png"
    picture.write_bytes(png(draw(PNG_SIZE), PNG_SIZE))
    print(f"{icon.name}: {icon.stat().st_size} bytes, {picture.name}: {picture.stat().st_size} bytes")


if __name__ == "__main__":
    main()
