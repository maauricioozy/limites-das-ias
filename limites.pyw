"""Limites das IAs: quanto ainda resta no Claude, no Codex e no Antigravity, na borda da tela.

Sem nenhuma opção, abre o painel. `python limites.pyw --help` mostra as outras.
"""

from __future__ import annotations

import argparse
import os
import shutil
import sys
import tempfile
import time
import traceback
from pathlib import Path

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT))  # com o Python isolado (-I), a pasta do programa não entra sozinha

from limites import config_store  # noqa: E402


def parse(argv: list[str]) -> argparse.Namespace:
    p = argparse.ArgumentParser(prog="limites.pyw", description="Quanto ainda resta no Claude, no Codex e no Antigravity.")
    p.add_argument("--demo", action="store_true", help="abre com números inventados, sem ler conta nenhuma")
    p.add_argument("--cena", choices=("normal", "baixo", "avisos"), default="normal", help="cena inicial da demonstração")
    p.add_argument("--fechar-em", type=float, default=0.0, metavar="SEGUNDOS", help="fecha sozinho depois desse tempo")
    p.add_argument("--fora-da-tela", action="store_true", help="abre longe da área visível, sem tomar o foco")
    p.add_argument("--autoteste", action="store_true", help="abre a demonstração fora da tela, confere as páginas e fecha")
    p.add_argument("--fechar", action="store_true", help="fecha o painel que estiver aberto")
    p.add_argument("--com-o-windows", choices=("sim", "nao"), help="liga ou desliga a abertura junto com o Windows")
    p.add_argument("--remover-ganchos", action="store_true", help="tira do Claude Code os ganchos instalados por este app")
    p.add_argument("--diagnostico", action="store_true", help="mostra quais programas foram encontrados e a versão deles")
    p.add_argument("--versao", action="version", version=f"{config_store.APP_NAME} {config_store.APP_VERSION}")
    return p.parse_args(argv)


def self_test(run) -> int:
    """Usa uma pasta de dados temporária e apaga no fim."""
    folder = tempfile.mkdtemp(prefix="limites-das-ias-teste-")
    os.environ[config_store.DATA_ENV] = folder
    try:
        code = run()
        log = config_store.data_dir() / "registro.txt"
        print(log.read_text(encoding="utf-8") if log.is_file() else "sem registro")
        print({0: "autoteste: ok", 3: "autoteste: WebView2 não instalado"}.get(code, "autoteste: falhou"))
        return code
    finally:
        for _ in range(20):  # o WebView2 leva um instante para soltar os arquivos
            shutil.rmtree(folder, ignore_errors=True)
            if not os.path.exists(folder):
                break
            time.sleep(0.5)


def main(argv: list[str]) -> int:
    args = parse(argv)
    if args.remover_ganchos:
        from limites.claude_hooks import remove_from_command_line

        return remove_from_command_line()
    if args.com_o_windows:
        from limites import autostart

        wanted = args.com_o_windows == "sim"
        return 0 if autostart.set_enabled(wanted, ROOT / "limites.pyw") == wanted else 1
    if args.diagnostico:
        from limites.providers import diagnosis

        print(diagnosis())
        return 0

    from limites import app

    if args.fechar:
        return 0 if app.close_running() else 1
    options = app.Options(
        demo=args.demo or args.autoteste, scene=args.cena, offscreen=args.fora_da_tela or args.autoteste,
        close_after=args.fechar_em, selftest=args.autoteste,
    )
    if args.autoteste:
        return self_test(lambda: app.start(ROOT, options))
    return app.start(ROOT, options)


if __name__ == "__main__":
    try:
        code = main(sys.argv[1:])
    except Exception:
        config_store.applog(traceback.format_exc())
        if sys.stderr is None:  # aberto pelo atalho: sem janela preta, o erro precisa aparecer em algum lugar
            import ctypes

            text = config_store.tr("auto", "did-not-open", path=config_store.data_dir() / "registro.txt")
            ctypes.windll.user32.MessageBoxW(None, text, config_store.APP_NAME, 0x10)
            sys.exit(1)
        raise
    sys.exit(code)
