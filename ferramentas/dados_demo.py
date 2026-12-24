"""Tudo o que as páginas recebem do programa na demonstração, em JSON, para as fotos e os testes de interface.

    python -I -X utf8 ferramentas/dados_demo.py [horário em ms]
"""

from __future__ import annotations

import itertools
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))

from limites import config_store, demo, tray_gfx  # noqa: E402
from limites.app import OPTIONS  # noqa: E402


def main() -> None:
    now = int(sys.argv[1]) if len(sys.argv) > 1 else None
    if now:
        config_store.time.time = lambda: now / 1000  # as fotos usam um relógio parado
    scenes = {}
    for scene in demo.SCENES:
        readings = demo.scene_readings(scene, now)
        left = {pid: config_store.left_pct(readings[pid], pid, "automatic", "gemini") for pid in config_store.PROVIDER_IDS}
        icons = {}
        for size in (1, 2, 3):
            for chosen in itertools.permutations(config_store.PROVIDER_IDS, size):
                for mode in ("numbers", "bars"):
                    rgba = tray_gfx.tray_rgba(mode, [left[pid] for pid in chosen])
                    icons[f"{mode}:{','.join(chosen)}"] = tray_gfx.rgba_to_data_url(rgba) if rgba else None
        scenes[scene] = {"readings": readings, "left": left, "icons": icons}
    config = config_store.Config(show_sessions=True).to_dict()
    json.dump({
        "scenes": scenes, "sessions": demo.scene_sessions(), "options": {name: config[name] for name in OPTIONS},
        "glyphs": tray_gfx.collect_glyphs(ROOT / "limites" / "assets"), "version": config_store.APP_VERSION,
        "themes": config_store.THEMES,
    }, sys.stdout, ensure_ascii=False)


if __name__ == "__main__":
    main()
