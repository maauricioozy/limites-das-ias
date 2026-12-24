"""As conversas em andamento: o que cada aviso muda e o que dá para deduzir dos arquivos do Claude Code."""

import json
import os
import time
import unittest
from unittest.mock import patch

from apoio import CasaFalsa

from limites import activity_watch as sessoes
from limites.activity_watch import ActivityMonitor, StateStore


class Estados(CasaFalsa):
    def test_vida_de_uma_sessao(self):
        lista = StateStore()
        with patch.object(sessoes, "now_ms", return_value=1_000_000_000) as relogio:
            def estados():
                return [(s["title"], s["state"]) for s in lista.snapshot("pt")["sessions"]]

            self.assertTrue(lista.apply("session_start", "abcdef", "C:/Projetos/loja", from_hook=True))
            lista.apply("running", "abcdef", from_hook=True)
            self.assertFalse(lista.apply("running", "abcdef", from_hook=True))
            self.assertEqual(estados(), [("loja · abcd", "running")])
            self.assertFalse(lista.apply("done", "abcdef"))  # o aviso vale mais que a dedução
            lista.apply("attention", "abcdef", from_hook=True)
            lista.apply("running", "zz99", "D:/padaria")
            self.assertEqual(estados(), [("loja · abcd", "attention"), ("padaria · zz99", "running")])
            self.assertTrue(lista.apply("session_end", "abcdef", from_hook=True))
            relogio.return_value += sessoes.RUNNING_STALE_MS + 1
            self.assertTrue(lista.sweep())
            self.assertEqual(estados(), [])

    def test_ultimo_passo_da_conversa(self):
        def linha(tipo, conteudo):
            return json.dumps({"type": tipo, "cwd": "C:/loja", "message": {"content": conteudo}})

        casos = {
            linha("user", "oi"): "user",
            linha("user", [{"type": "text", "text": "[Request interrupted by user]"}]): "stopped",
            linha("assistant", [{"type": "tool_use"}]): "tool",
            linha("assistant", [{"type": "text"}]) + '\n{"type":"summary"}\nlixo': "text",
            "": "other",
        }
        for texto, esperado in casos.items():
            self.assertEqual(sessoes.transcript_state(texto)[0], esperado)
        self.assertEqual([sessoes.state_from_age("tool", idade) for idade in (1000, 30_000)], ["running", "attention"])
        self.assertEqual([sessoes.state_from_age("text", idade) for idade in (1000, 30_000)], ["running", "done"])

    def test_conversa_recente_vira_uma_linha_sem_o_que_foi_escrito(self):
        conversa = {"type": "user", "cwd": "C:/Projetos/Ateliê Kiwi", "message": {"content": "segredo da conversa"}}
        self.grava(".claude/projects/p/abcd1234.jsonl", conversa)
        self.grava(".claude/projects/p/subagents/ef.jsonl", conversa)
        velha = self.grava(".claude/projects/p/velha.jsonl", conversa)
        os.utime(velha, (time.time() - 3600,) * 2)
        lista = StateStore()
        vigia = ActivityMonitor(lista, lambda: True, lambda: None)
        self.assertTrue(vigia.scan())
        foto = lista.snapshot("pt")
        self.assertEqual(foto["sessions"], [{"id": "abcd1234", "title": "Ateliê Kiwi · abcd", "state": "running"}])
        self.assertNotIn("segredo", repr(vars(lista)) + repr(vars(vigia)))
        self.assertFalse(self.dados.exists())
        lista.clear()
        self.assertEqual(lista.snapshot("pt")["agg"], "idle")

    def test_houve_conversa_desde_a_ultima_pergunta(self):
        self.assertFalse(sessoes.changed_since(0))
        conversa = self.grava(".claude/projects/p/abcd1234.jsonl", "texto que ninguém abre")
        alterada = int(conversa.stat().st_mtime * 1000)
        with patch("builtins.open", side_effect=AssertionError("abriu a conversa")):
            self.assertEqual([sessoes.changed_since(alterada + soma) for soma in (-1, 0)], [True, False])


if __name__ == "__main__":
    unittest.main()
