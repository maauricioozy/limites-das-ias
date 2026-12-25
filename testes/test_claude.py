"""O saldo do Claude perguntado a um Claude Code de mentira, que responde com números inventados."""

import json
import os
import subprocess
import threading
import time
import unittest
from datetime import datetime, timezone
from pathlib import Path
from unittest.mock import patch

from apoio import CasaFalsa, janela

from limites import providers
from limites.config_store import FRESH_MS, left_pct
from limites.providers import ClaudeProvider, claude_due, parse_claude_time

MINUTO = 60_000
SEMANA = "Current week (all models): 31% used · day 5 of 7 · resets Dec 26, 12pm (America/Sao_Paulo)"
RELATORIO = f"""You are currently using your subscription to power your Claude Code usage

Current session: 42% used · resets 3:45pm (America/Sao_Paulo)
{SEMANA}
Current week (Fable): 1% used · resets Dec 26, 12pm (America/Sao_Paulo)

What's contributing to your usage?
Current week (all models): 99% used
segredo do cliente"""

# Anota como foi chamado e responde com o que estiver em resposta.json. Sem "limites" lá, ele não conhece o pedido.
PROGRAMA = """
nome = ("login" if sys.argv[1] == "auth" else "antiga" if "--strict-mcp-config" in sys.argv
        else "pedido" if "--input-format" in sys.argv else "chamada")
chamada = {"args": sys.argv[1:], "pasta": os.getcwd(), "entrada": sys.stdin.read(),
           "ambiente": sorted(k for k in os.environ if k.startswith(("CLAUDE", "ANTHROPIC")))}
(aqui / nome).write_text(json.dumps(chamada), "utf-8")
r = json.loads((aqui / "resposta.json").read_text("utf-8"))
if nome == "login":
    print(json.dumps({"loggedIn": r["login"] != "none", "authMethod": r["login"], "email": "segredo do cliente"}))
    sys.exit(r["login"] == "none")
if nome != "antiga" and r.get("sem_modo_seguro"):
    sys.exit("error: unknown option '--safe-mode'")
if nome == "pedido":
    resposta = {"subtype": "success", "response": r["limites"]} if "limites" in r else {
        "subtype": "error", "error": "Unsupported control request subtype: get_usage", "error_code": "unsupported_request"}
    print("linha solta")
    print(json.dumps({"type": "system", "subtype": "ui_invalidate"}))
    if r.get("responde", True):
        print(json.dumps({"type": "control_response", "response": {**resposta, "request_id": "limits"}}), flush=True)
    time.sleep(r.get("trava", 0) if "limites" in r else 0)
    sys.exit()
print(json.dumps({"type": "system", "subtype": "init", "claude_code_version": r.get("versao", "2.1.357")}))
linha = {"type": "assistant", "message": {"content": [{"type": "text", "text": r.get("texto", "")}]}}
if "campos" in r:
    linha["usage_report"] = r["campos"]
print(json.dumps(linha), flush=True)
time.sleep(r.get("trava", 0))
"""


def hora(*partes):
    return int(datetime(*partes).timestamp() * 1000)


class Leitor(CasaFalsa):
    def setUp(self):
        super().setUp()
        self.instala("claude", PROGRAMA)
        self.leitor = ClaudeProvider(lambda *_: None)

    def pergunta(self, **resposta):
        self.grava("AppData/Roaming/npm/resposta.json", {"login": "claude.ai", **resposta})
        self.leitor._ask(providers.find_claude_cli())
        return self.leitor.get()

    def foi_chamado(self, nome):
        return (self.casa / "AppData/Roaming/npm" / nome).exists()

    def conversa_aberta(self):
        """O que uma conversa do Claude Code deixa no ambiente dos programas que ela abre."""
        return patch.dict(os.environ, {
            "CLAUDECODE": "1", "CLAUDE_CODE_SESSION_ID": "x", "CLAUDE_CODE_ENTRYPOINT": "cli", "ANTHROPIC_API_KEY": "x",
            "ANTHROPIC_AUTH_TOKEN": "x", "CLAUDE_CONFIG_DIR": str(self.casa), "CLAUDE_CODE_GIT_BASH_PATH": "bash"})


class PedidoDeLimites(Leitor):
    """O caminho de todo dia: só os limites, sem o Claude Code reler as conversas guardadas."""

    def limites(self, contado=None, **outros):
        renova = "2030-12-26T15:00:00+00:00"
        limites = {"limits": [
            {"kind": "weekly_all", "percent": 48, "resets_at": renova},
            {"kind": "weekly_scoped", "percent": 1, "resets_at": renova, "scope": {"model": {"display_name": "Fable"}}},
            {"kind": "session", "percent": 7, "resets_at": renova}]}
        if contado is not None:
            limites["seven_day_breakdown"] = {"as_of": datetime.fromtimestamp(contado / 1000, timezone.utc).isoformat()}
        return {"session": {"total_cost_usd": 0, "conta": "segredo do cliente"}, "subscription_type": "max",
                "rate_limits_available": True, "rate_limits": limites, "behaviors": None, **outros}

    def test_pede_so_os_limites_e_nunca_o_relatorio_que_rele_as_conversas(self):
        with self.conversa_aberta():
            leitura = self.pergunta(limites=self.limites())
        pedido = self.anotado("pedido")
        self.assertEqual(pedido["args"], ["-p", "--input-format", "stream-json", "--output-format", "stream-json", "--verbose",
                                          "--no-session-persistence", "--safe-mode", "--tools", ""])
        self.assertEqual(json.loads(pedido["entrada"]), {
            "type": "control_request", "request_id": "limits", "request": {"subtype": "get_usage", "skip_behaviors": True}})
        self.assertEqual(pedido["ambiente"], ["CLAUDE_CODE_GIT_BASH_PATH", "CLAUDE_CONFIG_DIR"])
        self.assertEqual(Path(pedido["pasta"]), self.dados)
        self.assertEqual([(w["id"], w["model"], w["used"]) for w in leitura["windows"]],
                         [("session", "", .07), ("weekly_all", "", .48), ("weekly_scoped", "Fable", .01)])
        self.assertEqual(left_pct(leitura, "claude", "automatic", "gemini"), 52)
        self.assertEqual([n for n in ("chamada", "antiga", "login") if self.foi_chamado(n)], [])
        self.assertNotIn("segredo", self.gravado())
        self.assertEqual(self.registro(), "")

    def test_numero_guardado_mostra_a_idade_que_tem(self):
        agora = hora(2027, 3, 10, 14, 30)
        with patch.object(providers, "now_ms", return_value=agora):
            for contado, esperado in ((agora - 3 * MINUTO, agora - 3 * MINUTO), (agora + MINUTO, agora), (None, agora)):
                leitura = self.pergunta(limites=self.limites(contado))
                self.assertEqual((leitura["status"], leitura["fetched_at"]), ("ok", esperado), contado)
            # Sem internet, o Claude Code repete o último número. Velho demais, ele não pode passar por saldo de agora.
            self.leitor.snapshot = providers.reading()
            velho = self.pergunta(limites=self.limites(agora - FRESH_MS))
        self.assertEqual((velho["status"], velho["note"], velho["windows"]), ("error", "unavailable", []))

    def test_motivo_de_cada_falta_de_numero(self):
        sem_conta = self.limites(rate_limits_available=False, rate_limits=None, subscription_type=None)
        casos = [
            (dict(limites=sem_conta, login="none"), "needsAuth", "missing"),
            (dict(limites=sem_conta, login="api_key"), "error", "no-plan"),
            (dict(limites=sem_conta, login="claude.ai"), "error", "no-plan"),
            (dict(limites=self.limites(rate_limits=None)), "error", "unavailable"),
            (dict(limites=self.limites(rate_limits={"limits": []})), "error", "unavailable"),
            (dict(limites=self.limites(rate_limits={"limits": "lixo", "seven_day_breakdown": "lixo"})), "error", "unavailable"),
        ]
        for resposta, estado, motivo in casos:
            leitura = self.pergunta(**resposta)
            self.assertEqual((leitura["status"], leitura["note"], leitura["windows"]), (estado, motivo, []), resposta)
        self.assertFalse(self.foi_chamado("chamada"))

    def test_programa_travado_e_encerrado_sem_cair_no_caminho_demorado(self):
        with patch.object(providers, "CLAUDE_LIMITS_TIMEOUT_SECS", 10):
            inicio = time.monotonic()
            self.assertEqual(self.pergunta(limites=self.limites(), trava=60)["status"], "ok")
            self.leitor.snapshot = providers.reading()
            self.assertEqual(self.pergunta(limites=self.limites(), trava=60, responde=False)["note"], "timeout")
        self.assertLess(time.monotonic() - inicio, 45)
        self.assertFalse(self.foi_chamado("chamada"))

    def test_sem_o_pedido_vale_o_relatorio_e_o_registro_avisa_uma_vez(self):
        aviso = "claude: o pedido de limites não foi aceito"
        for _ in range(2):
            self.assertEqual(self.pergunta(texto=SEMANA)["windows"][0]["used"], .31)
        self.assertEqual(self.registro().count(aviso), 1)
        self.assertEqual(self.pergunta(limites=self.limites())["windows"][1]["used"], .48)
        self.assertEqual(self.pergunta(texto=SEMANA)["windows"][0]["used"], .31)
        self.assertEqual(self.registro().count(aviso), 2)


class Relatorio(Leitor):
    """A reserva: um Claude Code que não conhece o pedido de limites e responde pelo comando /usage."""

    def test_faz_a_pergunta_certa_sem_levar_nada_da_conversa_aberta(self):
        with self.conversa_aberta():
            leitura = self.pergunta(texto=RELATORIO)
        chamada = self.anotado("chamada")
        self.assertEqual(chamada["args"], ["-p", "/usage", "--output-format", "stream-json", "--verbose",
                                           "--no-session-persistence", "--safe-mode", "--tools", ""])
        self.assertEqual(chamada["ambiente"], ["CLAUDE_CODE_GIT_BASH_PATH", "CLAUDE_CONFIG_DIR"])
        self.assertEqual((Path(chamada["pasta"]), chamada["entrada"]), (self.dados, ""))
        self.assertEqual([(w["id"], w["model"], w["used"]) for w in leitura["windows"]],
                         [("session", "", .42), ("weekly_all", "", .31), ("weekly_scoped", "Fable", .01)])
        self.assertEqual(left_pct(leitura, "claude", "automatic", "gemini"), 69)

    def test_o_resto_do_relatorio_nao_e_guardado(self):
        self.pergunta(texto=RELATORIO)
        self.pergunta(texto="segredo do cliente", login="none")
        self.assertIn("claude: sem leitura (missing)", self.registro())
        self.assertNotIn("segredo", self.gravado())

    def test_relatorio_em_campos_vale_mais_que_o_texto(self):
        renova = "2030-12-05T15:00:00Z"
        leitura = self.pergunta(texto=SEMANA, campos={"rate_limits": {"limits": [
            {"kind": "weekly_all", "percent": 56, "resets_at": renova},
            {"kind": "weekly_scoped", "percent": 38.5, "resets_at": renova, "scope": {"model": {"display_name": "Fable"}}},
            {"kind": "session", "percent": 0, "resets_at": None}, {"kind": "novo", "percent": None}, "lixo"]}})
        self.assertEqual([(w["id"], w["model"], w["used"], w["resets_at"]) for w in leitura["windows"]], [
            ("session", "", 0, None), ("weekly_all", "", .56, providers.parse_iso_ms(renova)),
            ("weekly_scoped", "Fable", .385, providers.parse_iso_ms(renova))])
        self.assertEqual(self.pergunta(texto=SEMANA, campos={"rate_limits": {"limits": None}})["windows"][0]["used"], .31)

    def test_claude_code_antigo_recebe_a_pergunta_de_outro_jeito(self):
        leitura = self.pergunta(texto=SEMANA, sem_modo_seguro=True)
        self.assertEqual((leitura["status"], leitura["windows"][0]["used"]), ("ok", .31))
        self.assertEqual(self.anotado("antiga")["args"][5:],
                         ["--no-session-persistence", "--setting-sources", "", "--strict-mcp-config", "--tools", ""])
        self.leitor = ClaudeProvider(lambda *_: None)
        self.leitor.snapshot = providers.reading()
        self.assertEqual(self.pergunta(texto="", sem_modo_seguro=True)["note"], "update")

    def test_motivo_de_cada_falta_de_numero(self):
        sem_limites = {"rate_limits": None}
        casos = [
            (dict(login="none"), "needsAuth", "missing"),
            (dict(login="api_key"), "error", "no-plan"),
            (dict(login="claude.ai"), "error", "no-plan"),
            (dict(login="claude.ai", versao="2.1.200"), "error", "update"),
            (dict(texto="You are currently using your subscription"), "error", "unavailable"),
            (dict(campos=sem_limites), "error", "unavailable"),
            (dict(texto=f"Showing last-known usage\n{SEMANA}"), "error", "unavailable"),
        ]
        for resposta, estado, motivo in casos:
            leitura = self.pergunta(**resposta)
            self.assertEqual((leitura["status"], leitura["note"], leitura["windows"]), (estado, motivo, []), resposta)

    def test_pausa_pedida_pelo_servico_e_respeitada(self):
        agora = hora(2027, 3, 1, 2, 50)
        with patch.object(providers, "now_ms", return_value=agora):
            leitura = self.pergunta(texto="Usage is rate limited until 3:14am (America/Sao_Paulo)")
            self.assertEqual((leitura["status"], leitura["note"]), ("backoff", "rate"))
            self.assertEqual(leitura["backoff_until"], hora(2027, 3, 1, 3, 14))
            self.assertEqual(self.pergunta(texto="rate limited until soon")["backoff_until"], agora + 10 * MINUTO)

    def test_falha_nao_apaga_o_numero_que_ainda_vale(self):
        boa = self.pergunta(texto=SEMANA)
        with patch.object(providers, "now_ms", return_value=boa["fetched_at"] + FRESH_MS - 1):
            self.assertEqual(self.pergunta(texto="", campos={}), boa)
        with patch.object(providers, "now_ms", return_value=boa["fetched_at"] + FRESH_MS):
            velha = self.pergunta(texto="", campos={})
        self.assertEqual((velha["status"], velha["windows"], velha["fetched_at"]), ("stale", boa["windows"], boa["fetched_at"]))
        self.assertIsNone(left_pct(velha, "claude", "automatic", "gemini"))

    def test_programa_travado_e_encerrado_e_a_resposta_inteira_vale(self):
        original = providers.run_hidden_job
        with patch.object(providers, "run_hidden_job", lambda args, _tempo, **o: original(args, 10, **o)):
            inicio = time.monotonic()
            self.assertEqual(self.pergunta(texto=SEMANA, trava=60)["status"], "ok")
            self.leitor.snapshot = providers.reading()
            self.assertEqual(self.pergunta(texto="", trava=60)["note"], "timeout")
        self.assertLess(time.monotonic() - inicio, 45)


class Leitura(unittest.TestCase):
    def test_datas_do_relatorio_viram_a_proxima_vez_no_relogio_daqui(self):
        agora = hora(2027, 3, 10, 14, 30)  # uma quarta-feira
        casos = {
            "3:45pm": hora(2027, 3, 10, 15, 45), "9am": hora(2027, 3, 11, 9), "12am": hora(2027, 3, 11),
            "2pm": hora(2027, 3, 10, 14),  # passou há meia hora: já renovou
            "Mon 12:00am": hora(2027, 3, 15), "Wed 2pm": hora(2027, 3, 17, 14), "Wed 3pm": hora(2027, 3, 10, 15),
            "Mar 26, 12pm": hora(2027, 3, 26, 12), "Mar 26, 12:30pm": hora(2027, 3, 26, 12, 30),
            "Jan 2, 2028, 12pm": hora(2028, 1, 2, 12), "Dec 1": hora(2027, 12, 1, 23, 59),
            "amanhã": None, "25:00pm": None, "Feb 30, 1pm": None, "": None,
        }
        for texto, esperado in casos.items():
            self.assertEqual(parse_claude_time(texto, agora), esperado, texto)

    def test_virada_do_ano(self):
        agora = hora(2026, 12, 29, 10)
        self.assertEqual(parse_claude_time("Jan 2, 12pm", agora), hora(2027, 1, 2, 12))
        self.assertEqual(parse_claude_time("Dec 31, 11:59pm", agora), hora(2026, 12, 31, 23, 59))
        self.assertEqual(parse_claude_time("12:10am", hora(2026, 12, 31, 23, 50)), hora(2027, 1, 1, 0, 10))
        self.assertEqual(parse_claude_time("Dec 31, 11pm", hora(2026, 12, 31, 23, 20)), hora(2026, 12, 31, 23))
        self.assertEqual(parse_claude_time("Feb 29, 1pm", hora(2027, 12, 1)), hora(2028, 2, 29, 13))

    def test_linhas_diferentes_do_esperado(self):
        ws = providers.windows_from_claude_text(
            "Current session: <1% used\nCurrent week (Opus only): 7.5% used · resets sometime\n"
            "Current week: 130% used\nCurrent week (all models): muito", hora(2027, 3, 10))
        self.assertEqual([(w["id"], w["model"], w["used"], w["reset_unknown"]) for w in ws], [
            ("session", "", .01, False), ("weekly_scoped", "Opus", .075, True), ("weekly_all", "", 1, False)])


class Ritmo(CasaFalsa):
    def test_quando_perguntar_de_novo(self):
        feita, renova = 1000 * MINUTO, 1003 * MINUTO
        parado, em_uso = (lambda _: False), (lambda _: True)

        def proxima(agora=feita, *, botao=False, pausa=0, falhas=0, renovacoes=(), uso=parado):
            return (claude_due(feita, botao, pausa, falhas, list(renovacoes), uso, agora) - feita) / MINUTO

        self.assertEqual(proxima(feita + 5 * MINUTO, uso=em_uso), 5)
        self.assertEqual(proxima(feita + 5 * MINUTO), 10)
        self.assertEqual(proxima(botao=True), 1)  # nunca duas perguntas com menos de um minuto entre elas
        self.assertEqual(proxima(botao=True, pausa=feita + 30 * MINUTO), 30)
        self.assertAlmostEqual(proxima(renovacoes=[renova, feita - 1]), 3 + 5 / 60)
        self.assertEqual(proxima(renovacoes=[feita + 100]), 1)
        self.assertEqual([proxima(falhas=n) for n in range(1, 7)], [1, 2, 4, 8, 10, 10])
        for uso in (em_uso, parado):  # nem a resposta mais demorada deixa o número envelhecer na tela
            espera = proxima(feita + 5 * MINUTO, uso=uso) * MINUTO + providers.CLAUDE_TIMEOUT_SECS * 1000
            self.assertLess(espera, FRESH_MS)
        limite = providers.CLAUDE_LIMITS_TIMEOUT_SECS * 1000  # uma resposta que estoura ainda deixa tempo para outra pergunta
        self.assertLess(providers.CLAUDE_IDLE_MS + limite + proxima(falhas=1) * MINUTO, FRESH_MS)

    def test_falta_o_programa(self):
        leitor = ClaudeProvider(lambda *_: None)
        leitor._turn()
        self.assertEqual(leitor.get()["status"], "absent")
        (self.casa / "AppData/Roaming/Claude").mkdir(parents=True)  # tem o aplicativo de computador, falta o Claude Code
        leitor._turn()
        self.assertEqual((leitor.get()["status"], leitor.get()["note"]), ("error", "install"))
        self.instala("claude", PROGRAMA)
        self.grava("AppData/Roaming/npm/resposta.json", {"texto": SEMANA})
        leitor._asked = 0
        leitor._turn()
        self.assertEqual(leitor.get()["status"], "ok")

    def test_programa_embutido_no_aplicativo_de_computador_nao_serve(self):
        self.assertTrue(providers.is_claude_desktop_owned(Path(r"C:\Program Files\WindowsApps\Claude_1\claude.exe")))
        self.assertFalse(providers.is_claude_desktop_owned(Path(r"C:\Users\ana\.local\bin\claude.exe")))
        self.assertIsNone(providers.find_claude_cli())
        self.assertEqual(self.grava(".local/bin/claude.exe", ""), providers.find_claude_cli())

    def test_ao_abrir_mostra_o_numero_recente_e_pergunta_de_novo(self):
        self.instala("claude", PROGRAMA)
        self.grava("AppData/Roaming/npm/resposta.json", {"texto": SEMANA})
        antes = providers.reading("ok", [janela("weekly_all", .3)], providers.now_ms() - 8 * MINUTO)
        arquivo = self.grava("dados/claude.json", antes)
        os.utime(arquivo, (antes["fetched_at"] / 1000,) * 2)
        vistos, para, nova = [], threading.Event(), threading.Event()

        def emite(_, leitura):
            vistos.append((leitura["status"], leitura["windows"][0]["used"]))
            if len(vistos) == 2:
                nova.set()

        ClaudeProvider(emite).start(para)
        self.assertTrue(nova.wait(20))
        para.set()
        self.assertEqual(vistos, [("ok", .3), ("ok", .31)])
        self.assertGreater(ClaudeProvider(emite)._asked, providers.now_ms() - MINUTO)  # abrir e fechar não repete a pergunta

    def test_programa_que_sumiu_ou_nao_abre_vira_aviso(self):
        leitor = ClaudeProvider(lambda *_: None)
        for erro, motivo in ((OSError(), "cli"), (subprocess.SubprocessError(), "cli")):
            leitor.snapshot = providers.reading()
            with patch.object(providers, "run_hidden_job", side_effect=erro):
                leitor._ask(Path("claude.exe"))
            self.assertEqual((leitor.get()["status"], leitor.get()["note"]), ("error", motivo))

    def test_erro_inesperado_vai_para_o_registro_e_a_leitura_recomeca(self):
        for leitor, pergunta in (
            (ClaudeProvider(lambda *_: None), "_turn"), (providers.CodexProvider(lambda *_: None), "read_once"),
            (providers.AntigravityProvider(lambda *_: None), "read_cli_once"),
        ):
            tentou, para = threading.Event(), threading.Event()

            def quebra(tentou=tentou):
                tentou.set()
                raise RuntimeError("segredo do cliente")

            with self.subTest(leitor.event), patch.object(leitor, pergunta, side_effect=quebra):
                leitor.start(para)
                self.assertTrue(tentou.wait(5))
                tentou.clear()
                leitor.request_refresh()  # Atualizar agora não espera a pausa
                self.assertTrue(tentou.wait(5))
                para.set()
                leitor.request_refresh()
                self.assertIn(f"{leitor.event}: erro inesperado (RuntimeError em quebra, linha ", self.gravado())
        self.assertNotIn("segredo do cliente", self.gravado())


if __name__ == "__main__":
    unittest.main()
