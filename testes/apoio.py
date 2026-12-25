"""Peças comuns: cada teste roda com uma pasta de usuário vazia e nunca vê credencial ou escolha de verdade."""

from __future__ import annotations

import ctypes
import json
import os
import sys
import tempfile
import threading
import unittest
from ctypes import wintypes
from pathlib import Path
from typing import Any
from unittest.mock import patch

RAIZ = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(RAIZ))


class CasaFalsa(unittest.TestCase):
    def setUp(self) -> None:
        temp = tempfile.TemporaryDirectory(prefix="limites-teste-", ignore_cleanup_errors=True)
        self.addCleanup(temp.cleanup)
        self.casa = Path(temp.name).resolve() / "Zé & Ana"  # espaço, acento e & no caminho
        self.casa.mkdir()
        self.dados = self.casa / "dados"
        ambiente = {
            "USERPROFILE": str(self.casa), "HOME": str(self.casa),
            "APPDATA": str(self.casa / "AppData" / "Roaming"), "LOCALAPPDATA": str(self.casa / "AppData" / "Local"),
            "LIMITES_DADOS": str(self.dados),
            "PATH": os.path.join(os.environ["SystemRoot"], "System32"),  # sem os programas deste computador
            "PYTHON_DO_TESTE": sys.executable,
        }
        pressa = patch("limites.processo.YIELD_SECS", 0)  # com o computador cheio, ceder a vez atrasaria cada teste
        for troca in (patch.dict(os.environ, ambiente), pressa):
            troca.start()
            self.addCleanup(troca.stop)
        for nome in [k for k in os.environ if k.startswith(("CLAUDE", "ANTHROPIC", "CODEX"))]:
            del os.environ[nome]

    def grava(self, caminho: str, conteudo: Any) -> Path:
        """Texto vai como está; o resto vira JSON."""
        arquivo = self.casa / caminho
        arquivo.parent.mkdir(parents=True, exist_ok=True)
        arquivo.write_text(conteudo if isinstance(conteudo, str) else json.dumps(conteudo), encoding="utf-8")
        return arquivo

    def instala(self, nome: str, roteiro: str) -> Path:
        """Um claude ou codex de mentira, do jeito que o npm instala: um .cmd que chama um script."""
        script = "import json, os, sys, time\nfrom pathlib import Path\naqui = Path(__file__).parent\n"
        self.grava(f"AppData/Roaming/npm/{nome}.py", script + roteiro)
        return self.grava(f"AppData/Roaming/npm/{nome}.cmd", f'@"%PYTHON_DO_TESTE%" -I -X utf8 "%~dp0{nome}.py" %*\n')

    def anotado(self, nome: str) -> Any:
        """O que o programa de mentira anotou sobre a chamada."""
        return json.loads((self.casa / "AppData/Roaming/npm" / nome).read_text("utf-8"))

    def gravado(self) -> str:
        """Tudo que o painel escreveu no disco."""
        return "".join(p.read_text("utf-8") for p in self.dados.rglob("*") if p.is_file())

    def abre_painel(self, opcoes: Any) -> tuple[Any, threading.Thread]:
        """Um painel só com a janela escondida que recebe os recados do Windows. Nada aparece na tela."""
        from limites import app

        aberto, paineis = threading.Event(), []

        def roda() -> None:
            painel = app.App(RAIZ, opcoes)
            painel._create_window("central", "teste", 0, 0, (0, 0, 0, 0))
            paineis.append(painel)
            aberto.set()
            mensagem = wintypes.MSG()
            while app.user32.GetMessageW(ctypes.byref(mensagem), None, 0, 0) > 0:
                app.user32.DispatchMessageW(ctypes.byref(mensagem))
            # O Windows guarda o tipo da janela até o processo acabar, e o próximo teste usa o mesmo nome.
            programa = ctypes.c_void_p(app.kernel32.GetModuleHandleW(None))
            app.user32.UnregisterClassW(f"LimitesDasIAs.Central{opcoes.suffix}", programa)

        linha = threading.Thread(target=roda, daemon=True)
        linha.start()
        self.assertTrue(aberto.wait(5))
        self.addCleanup(linha.join, 5)
        self.addCleanup(app.user32.PostMessageW, paineis[0]._hwnds["central"], app.WM_QUIT_APP, 0, 0)
        return paineis[0], linha

    def registro(self) -> str:
        arquivo = self.dados / "registro.txt"
        return arquivo.read_text("utf-8") if arquivo.is_file() else ""


def janela(wid: str, usado: float, renova: int | None = None, **outros: Any) -> dict[str, Any]:
    return {"id": wid, "label": wid, "used": usado, "resets_at": renova, "group": None, "model": "",
            "reset_unknown": False, **outros}
