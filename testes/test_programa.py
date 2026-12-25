"""O programa aberto de verdade, sempre em demonstração e fora da tela, com uma pasta de usuário vazia."""

import json
import subprocess
import sys
import time
import unittest

from apoio import RAIZ, CasaFalsa

from limites.config_store import APP_VERSION

SEM_WEBVIEW2 = 3


class Programa(CasaFalsa):
    def abre(self, *opcoes, espera=90):
        # -B: não deixa arquivo compilado na pasta do programa
        return subprocess.run(
            [sys.executable, "-I", "-B", "-X", "utf8", str(RAIZ / "limites.pyw"), *opcoes],
            capture_output=True, text=True, encoding="utf-8", timeout=espera, cwd=self.casa)

    def test_abre_confere_as_duas_paginas_e_fecha(self):
        saida = self.abre("--autoteste")
        if saida.returncode == SEM_WEBVIEW2:
            self.skipTest("este Windows não tem o WebView2")
        self.assertEqual(saida.returncode, 0, saida.stdout + saida.stderr)
        for trecho in ("página pronta: pilula", "página pronta: ajustes", "autoteste: ok"):
            self.assertIn(trecho, saida.stdout)
        self.assertNotIn("falhou", saida.stdout)
        self.assertFalse(self.dados.exists())

    def test_demonstracao_fecha_sozinha_e_nao_pergunta_nada_a_ninguem(self):
        for nome in ("claude", "codex"):
            self.instala(nome, "(aqui / 'chamado').write_text('1')")
        inicio = time.monotonic()
        saida = self.abre("--demo", "--cena", "baixo", "--fora-da-tela", "--fechar-em", "3")
        if saida.returncode == SEM_WEBVIEW2:
            self.skipTest("este Windows não tem o WebView2")
        self.assertEqual(saida.returncode, 0, saida.stdout + saida.stderr)
        self.assertLess(time.monotonic() - inicio, 60)
        registro = (self.dados / "demonstracao/registro.txt").read_text("utf-8")
        self.assertIn("demonstração", registro)
        self.assertIn("Limites das IAs fechado", registro)
        self.assertEqual(sorted(p.name for p in self.dados.iterdir()), ["demonstracao"])
        self.assertFalse((self.casa / "AppData/Roaming/npm/chamado").exists())

    def test_painel_de_verdade_mostra_o_saldo_que_os_programas_informam(self):
        self.instala("claude", """
linha = {"type": "text", "text": "Current week (all models): 31% used"}
print(json.dumps({"type": "assistant", "message": {"content": [linha]}}))
""")
        self.instala("codex", """
for linha in sys.stdin:
    pedido = json.loads(linha)
    if "id" in pedido:
        saldo = {"rateLimits": {"primary": {"usedPercent": 54, "windowDurationMins": 10080}}}
        print(json.dumps({"id": pedido["id"], "result": saldo}), flush=True)
""")
        saida = self.abre("--fora-da-tela", "--fechar-em", "25")  # folga para o computador cheio
        if saida.returncode == SEM_WEBVIEW2:
            self.skipTest("este Windows não tem o WebView2")
        self.assertEqual(saida.returncode, 0, saida.stdout + saida.stderr)
        lidos = {nome: json.loads((self.dados / f"{nome}.json").read_text("utf-8")) for nome in ("claude", "codex")}
        self.assertEqual({nome: (r["status"], r["windows"][0]["used"]) for nome, r in lidos.items()},
                         {"claude": ("ok", .31), "codex": ("ok", .54)})
        self.assertNotIn("falhou", self.registro())

    def test_versao_e_diagnostico_sem_abrir_janela(self):
        self.assertEqual(self.abre("--versao").stdout.strip(), f"Limites das IAs {APP_VERSION}")
        saida = self.abre("--diagnostico")
        self.assertEqual(saida.returncode, 0)
        self.assertIn("Codex: programa codex não encontrado", saida.stdout)
        self.assertEqual(self.abre("--inventada").returncode, 2)

    def test_tira_os_ganchos_pela_linha_de_comando(self):
        self.assertEqual(self.abre("--remover-ganchos").returncode, 0)
        self.assertFalse((self.casa / ".claude").exists())
        self.grava(".claude/settings.json", {"model": "opus", "hooks": {"Stop": [{"hooks": [
            {"type": "command", "command": "cmd", "args": ["aviso.py", "limites-das-ias:done"]}]}]}})
        self.assertEqual(self.abre("--remover-ganchos").returncode, 0)
        self.assertEqual(json.loads((self.casa / ".claude/settings.json").read_text("utf-8")), {"model": "opus"})
        self.grava(".claude/settings.json", "{quebrado")
        self.assertEqual(self.abre("--remover-ganchos").returncode, 1)
        self.assertEqual((self.casa / ".claude/settings.json").read_text("utf-8"), "{quebrado")

    def test_dados_da_demonstracao_para_as_fotos(self):
        saida = subprocess.run(
            [sys.executable, "-I", "-B", "-X", "utf8", str(RAIZ / "ferramentas/dados_demo.py"), "1800000000000"],
            capture_output=True, text=True, encoding="utf-8", timeout=30)
        self.assertEqual(saida.returncode, 0, saida.stderr)
        self.assertEqual(set(json.loads(saida.stdout)["scenes"]), {"normal", "baixo", "avisos"})


if __name__ == "__main__":
    unittest.main()
