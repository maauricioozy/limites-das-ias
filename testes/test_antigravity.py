"""O saldo do Antigravity e o jeito de rodar os programas escondidos, com respostas inventadas."""

import ctypes
import json
import subprocess
import sys
import threading
import time
import unittest
from pathlib import Path
from unittest.mock import patch

from apoio import CasaFalsa, janela

from limites import processo, providers
from limites.config_store import FRESH_MS, left_pct
from limites.processo import HiddenProcess, run_hidden_job

AGORA = 1_800_000_000_000
HORA = 3_600_000


class ProgramaEscondido(CasaFalsa):
    def test_devolve_a_saida_e_encerra_quem_passa_do_tempo(self):
        codigo, saida, _ = run_hidden_job([sys.executable, "-I", "-X", "utf8", "-c", "print('olá')"], 20)
        self.assertEqual((codigo, saida.strip()), (0, "olá"))
        inicio = time.monotonic()
        with self.assertRaises(subprocess.TimeoutExpired) as erro:
            run_hidden_job([sys.executable, "-I", "-c", "import time; print(1, flush=True); time.sleep(60)"], 10)
        self.assertEqual(erro.exception.output.strip(), b"1")
        self.assertLess(time.monotonic() - inicio, 45)

    def test_comeca_cedendo_a_vez_e_o_programa_lento_passa_a_prioridade_normal(self):
        """O programa e o que ele abriu esperam até se ver na prioridade normal."""
        espera = (f"import ctypes, subprocess, sys, time\nfim = time.time() + 30\n"
                  f"normal = lambda: ctypes.windll.kernel32.GetPriorityClass(ctypes.c_void_p(-1)) == {processo.NORMAL_PRIORITY}\n"
                  f"while not normal() and time.time() < fim: time.sleep(.05)\nprint(normal(), flush=True)\n")
        pai = f"import subprocess, sys\nfilho = subprocess.Popen([sys.executable, '-I', '-c', {espera!r}])\n{espera}filho.wait()\n"
        with patch.object(processo, "YIELD_SECS", 2):
            programa = HiddenProcess([sys.executable, "-I", "-c", pai])
        self.addCleanup(programa.end)
        inicio = ctypes.windll.kernel32.GetPriorityClass(ctypes.c_void_p(int(programa.popen._handle)))
        self.assertEqual(inicio, processo.BELOW_NORMAL_PRIORITY)  # cede a vez ao jogo
        self.assertEqual(programa.popen.communicate(timeout=60)[0].split(), [b"True", b"True"])

    def test_encerra_tambem_o_que_o_programa_abriu(self):
        """O claude.cmd do npm abre outro programa: encerrar só o primeiro deixaria o segundo rodando."""
        pai = ("import subprocess, sys, time; p = subprocess.Popen([sys.executable, '-I', '-c', 'import time; time.sleep(60)']); "
               "print(p.pid, flush=True); time.sleep(60)")
        with self.assertRaises(subprocess.TimeoutExpired) as erro:
            run_hidden_job([sys.executable, "-I", "-c", pai], 12)  # folga para o computador cheio
        aberto = processo._kernel32.OpenProcess(0x0010_0000, False, int(erro.exception.output))  # só para esperar por ele
        if aberto:
            self.addCleanup(ctypes.windll.kernel32.CloseHandle, ctypes.c_void_p(aberto))
            self.assertEqual(ctypes.windll.kernel32.WaitForSingleObject(ctypes.c_void_p(aberto), 3000), 0)

    def test_diagnostico_mostra_so_os_programas(self):
        texto = providers.diagnosis()
        self.assertIn("Claude: programa claude não encontrado", texto)
        self.assertIn("Codex: programa codex não encontrado", texto)
        self.assertIn("Antigravity: programa agy não encontrado", texto)
        self.instala("claude", "print('2.1.357 (Claude Code)')")
        self.instala("codex", "print('codex-cli 0.177.1')")
        texto = providers.diagnosis()
        self.assertIn("Claude: programa claude 2.1.357\nCodex: programa codex 0.177.1\n", texto)
        self.assertNotIn("Ana", texto)


class Antigravity(CasaFalsa):
    def setUp(self):
        super().setUp()
        self.leitor = providers.AntigravityProvider(lambda *_: None)
        self.relatorio = json.dumps({"status": "SUCCESS", "command": {"name": "usage", "data": {"groups": [
            {"name": "Gemini Models", "buckets": [
                {"name": "Weekly Limit Remaining", "remaining_fraction": .9846, "reset_time": "2030-12-24T13:45:11Z"},
                {"name": "Five Hour Limit Remaining", "remaining_fraction": 1, "reset_time": None}]}]}}})

    def com_programa(self, **resposta):
        troca = patch.object(providers, "find_agy", return_value=Path("agy.exe"))
        troca.start()
        self.addCleanup(troca.stop)
        troca = patch.object(providers, "run_hidden_job", **resposta)
        self.addCleanup(troca.stop)
        return troca.start()

    def test_relatorio_em_json(self):
        programa = self.com_programa(return_value=(0, self.relatorio, ""))
        leitura = self.leitor.read_cli_once()
        programa.assert_called_once_with(["agy.exe", "usage", "--json"], providers.AG_USAGE_TIMEOUT_SECS)
        curta, semana = leitura["windows"]
        self.assertAlmostEqual(semana["used"], .0154)
        self.assertEqual((semana["group"], curta["resets_at"]), ("Gemini Models", None))
        self.assertEqual(left_pct(leitura, "antigravity", "automatic", "gemini"), 98)
        with self.assertRaises(ValueError):
            providers.parse_agy_quota(self.relatorio.replace("0.9846", "1.5"))

    def test_tempo_esgotado_so_aproveita_relatorio_inteiro_e_depois_se_recupera(self):
        programa = self.com_programa()
        for saida, estado in ((b"", "error"), (self.relatorio[:-5].encode(), "error"), (self.relatorio.encode(), "ok")):
            programa.side_effect = subprocess.TimeoutExpired(["agy"], 150, output=saida)
            leitura = self.leitor.read_cli_once()
            self.assertEqual(leitura["status"], estado)
        self.leitor.snapshot = leitura
        programa.side_effect = subprocess.TimeoutExpired(["agy"], 150)
        self.assertEqual(self.leitor.read_cli_once(), leitura)  # o número recente continua na tela
        leitura["fetched_at"] -= FRESH_MS
        velha = self.leitor.read_cli_once()
        self.assertEqual((velha["status"], velha["note"], velha["fetched_at"]), ("stale", "timeout", leitura["fetched_at"]))
        self.assertIsNone(left_pct(velha, "antigravity", "automatic", "gemini"))
        programa.side_effect = None
        programa.return_value = (0, self.relatorio, "")
        self.assertEqual(self.leitor.read_cli_once()["status"], "ok")
        programa.return_value = (1, "", "authentication required")
        self.assertEqual(self.leitor.read_cli_once()["status"], "needsAuth")

    def test_falha_com_numero_recente_tenta_de_novo_mais_cedo(self):
        programa = self.com_programa(side_effect=subprocess.TimeoutExpired(["agy"], 240))
        self.leitor.snapshot = providers.reading("ok", [janela("gemini-weekly", .1)], providers.now_ms() - providers.CLI_FRESH_MS)
        fim, relogio = threading.Event(), [1000.0]

        def passa_um_minuto(segundos):
            relogio[0] += segundos + 1
            if relogio[0] > 1200:
                fim.set()

        with patch.object(self.leitor, "_sleep", passa_um_minuto), \
                patch.object(providers.time, "monotonic", lambda: relogio[0]):
            self.leitor._loop(fim)
        self.assertEqual(programa.call_count, 3)  # logo, depois de 1 minuto e depois de mais 2
        self.assertEqual(self.leitor.get()["status"], "ok")

    def test_programa_antigo_sem_o_comando_usa_o_texto(self):
        programa = self.com_programa(side_effect=[
            (1, "", "unknown command usage"),
            (0, "Gemini Models\tWeekly Limit Remaining\t82%\t2030-11-30T20:03:01Z", "")])
        self.assertEqual(self.leitor.read_cli_once()["status"], "ok")
        self.assertEqual(programa.call_count, 2)

    def test_linha_estragada_e_ignorada_e_renovacao_ilegivel_e_marcada(self):
        ws = providers.parse_agy_quota(
            "Gemini Models\tWeekly Limit Remaining\t82%\t2030-11-30T20:03:01Z\n"
            "Ruim\tWeekly Limit Remaining\tnada%\t2030-11-30T20:03:01Z\n"
            "Claude and GPT models\tWeekly Limit Remaining\t100%\t1970-01-01T00:00:00Z\n"
            "Ação Models\tFive Hour Limit Remaining\t50%\tamanhã\n", current_ms=AGORA)
        self.assertEqual([w["reset_unknown"] for w in ws], [False, False, True])
        self.assertIsNone(ws[1]["resets_at"])

    def test_formatos_de_renovacao(self):
        casos = {"in 2d 4h": AGORA + 52 * HORA, "resets in 30min": AGORA + HORA // 2, "1900000000": 1_900_000_000_000,
                 "2030-12-24 13:45 -0300": 1_924_361_100_000, "2030-12-24 16:45 UTC": 1_924_361_100_000, "never": None}
        for texto, esperado in casos.items():
            self.assertEqual(providers._parse_reset_field(texto, AGORA), (esperado, False), texto)

    def test_leitura_recente_volta_como_atual_ao_reabrir(self):
        for idade, estado in ((60_000, "ok"), (providers.CLI_FRESH_MS + 1000, "stale")):
            self.grava("dados/antigravity.json", {
                "status": "ok", "windows": [janela("gemini-weekly", .1)], "fetched_at": providers.now_ms() - idade})
            self.assertEqual(providers.AntigravityProvider(lambda *_: None).get()["status"], estado)


if __name__ == "__main__":
    unittest.main()
