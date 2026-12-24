"""Ganchos do Claude Code em uma pasta de usuário falsa, com a entrega de verdade a uma janela de teste."""

import ctypes
import json
import os
import queue
import subprocess
import unittest
from unittest.mock import patch

from apoio import CasaFalsa

from limites import aviso
from limites import claude_hooks as ganchos
from limites.app import Options

MEU = {"type": "command", "command": "echo meu"}


class Ganchos(CasaFalsa):
    def setUp(self):
        super().setUp()
        self.arquivo = self.casa / ".claude" / "settings.json"

    def escreve(self, conteudo):
        return self.grava(".claude/settings.json", conteudo)

    def le(self):
        return json.loads(self.arquivo.read_text("utf-8"))

    def copias(self):
        return list(self.arquivo.parent.glob("settings.json.antes-limites-das-ias-*"))

    def test_instala_e_desfaz_sem_perder_nada_da_pessoa(self):
        antes = {"model": "opus", "nota": "coração", "hooks": {"Stop": [{"hooks": [MEU]}], "PreCompact": []}}
        self.escreve(antes)
        original = self.arquivo.read_bytes()
        self.assertEqual(ganchos.status(), "off")
        with patch.object(ganchos, "__file__", r"C:\Pasta antiga\limites\claude_hooks.py"):
            ganchos.install()
            self.assertEqual(ganchos.status(), "on")
        self.assertEqual(ganchos.status(), "outdated")
        self.assertEqual([c.read_bytes() for c in self.copias()], [original])
        self.assertIn("coração", self.arquivo.read_text("utf-8"))
        ganchos.install()  # instalar de novo troca, não soma
        self.assertEqual(ganchos.status(), "on")
        self.assertEqual(ganchos.uninstall(), len(ganchos.WIRING))
        self.assertEqual(self.le(), antes)
        self.assertEqual(ganchos.uninstall(), 0)

    def test_cria_o_arquivo_quando_ainda_nao_existe(self):
        ganchos.install()
        self.assertEqual(set(self.le()), {"hooks"})
        self.assertEqual(self.copias(), [])
        ganchos.uninstall()
        self.assertEqual(self.le(), {})

    def test_divide_a_entrada_com_gancho_de_outro_programa(self):
        ganchos.install()
        raiz = self.le()
        raiz["hooks"]["Stop"][0]["hooks"].insert(0, MEU)
        self.escreve(raiz)
        ganchos.uninstall()
        self.assertEqual(self.le(), {"hooks": {"Stop": [{"hooks": [MEU]}]}})

    def test_arquivo_que_nao_da_para_ler_fica_como_esta(self):
        for conteudo in ('{"model": "opus",', "[]", '{"hooks": []}', '{"hooks": {"Stop": "texto"}}'):
            self.escreve(conteudo)
            with self.assertRaises(ganchos.HookError) as erro:
                ganchos.install()
            self.assertEqual(str(erro.exception), "unreadable")
            self.assertEqual(self.arquivo.read_text("utf-8"), conteudo)
        self.assertEqual(self.copias(), [])

    def test_gravacao_recusada_vira_erro_na_tela(self):
        self.escreve({})
        with patch.object(ganchos, "atomic_write_bytes", side_effect=PermissionError), \
                self.assertRaises(ganchos.HookError) as erro:
            ganchos.install()
        self.assertEqual(str(erro.exception), "write")

    def test_claude_code_antigo_e_recusado_antes_de_mexer(self):
        self.instala("claude", "print('2.1.138 (Claude Code)')")
        with self.assertRaises(ganchos.HookError) as erro:
            ganchos.install()
        self.assertEqual(str(erro.exception), "old-claude")
        self.assertFalse(self.arquivo.exists())


class Entrega(CasaFalsa):
    def setUp(self):
        super().setUp()
        ganchos.install()
        self.ganchos = json.loads((self.casa / ".claude/settings.json").read_text("utf-8"))["hooks"]

    def dispara(self, evento, janela, texto=b"", **ambiente):
        """Roda o comando que ficou no settings.json, como o Claude Code faz."""
        g = self.ganchos[evento][-1]["hooks"][0]
        self.assertTrue(g["async"])
        saida = subprocess.run([g["command"], *g["args"], janela], input=texto, env={**os.environ, **ambiente},
                               capture_output=True, timeout=20, cwd=self.casa)
        self.assertEqual((saida.returncode, saida.stdout, saida.stderr), (0, b"", b""))

    def test_aviso_chega_inteiro_ao_painel(self):
        painel, _ = self.abre_painel(Options(offscreen=True))
        recebidos = queue.Queue()
        painel._on_hook = lambda *partes: recebidos.put(partes)
        janela, pasta = aviso.WINDOW + painel.options.suffix, r"C:\Projetos\Ateliê Kiwi"
        for evento, _, nome in ganchos.WIRING:
            self.dispara(evento, janela, CLAUDE_CODE_SESSION_ID="s1", CLAUDE_PROJECT_DIR=pasta)
            self.assertEqual(recebidos.get(timeout=5), (nome, "s1", pasta))
        texto = json.dumps({"session_id": "s2", "cwd": pasta, "tool_input": "x" * 100_000})
        self.dispara("Stop", janela, texto.encode())
        self.assertEqual(recebidos.get(timeout=5), ("done", "s2", pasta))
        aviso.send("inventado", "s1", pasta, janela)
        self.assertTrue(recebidos.empty())

    def test_painel_fechado_ou_aviso_sem_sentido_nao_vira_erro_no_claude_code(self):
        self.dispara("Stop", "LimitesDasIAs.Fechado", CLAUDE_CODE_SESSION_ID="s1")
        self.dispara("Stop", "LimitesDasIAs.Fechado", b"isto nem e JSON")
        self.assertEqual(sorted(p.name for p in self.casa.iterdir()), [".claude"])

    def test_mensagem_de_outro_programa_e_ignorada(self):
        self.assertEqual(self.recebe(aviso._SIGNATURE, b'["done", "s1", "C:/loja"]'), ("done", "s1", "C:/loja"))
        for marca, texto in ((7, b'["done", "s1", ""]'), (aviso._SIGNATURE, b"{}"), (aviso._SIGNATURE, b'["done", 1, ""]'),
                             (aviso._SIGNATURE, b"\xff"), (aviso._SIGNATURE, b"[" + b" " * 5000 + b"]")):
            self.assertIsNone(self.recebe(marca, texto))

    @staticmethod
    def recebe(marca, texto):
        guarda = ctypes.create_string_buffer(texto, len(texto))
        dados = aviso._CopyData(marca, len(texto), ctypes.cast(guarda, ctypes.c_void_p))
        return aviso.unpack(ctypes.addressof(dados))


if __name__ == "__main__":
    unittest.main()
