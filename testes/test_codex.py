"""O saldo do Codex perguntado a um codex de mentira e a reserva pelos registros de sessão, com números inventados."""

import json
import threading
import time
import unittest
from pathlib import Path
from unittest.mock import patch

from apoio import CasaFalsa

from limites import providers
from limites.config_store import APP_ID, left_pct

# Conversa como o codex app-server: uma mensagem JSON por linha, com avisos e pedidos no meio.
PROGRAMA = """
r = json.loads((aqui / "resposta.json").read_text("utf-8"))
if sys.argv[1:] != ["app-server"] or r.get("sem_comando"):
    sys.exit(2)
def diz(**mensagem):
    print(json.dumps(mensagem), flush=True)
recebidas = []
for linha in sys.stdin:
    recebidas.append(json.loads(linha))
    (aqui / "recebidas").write_text(json.dumps(recebidas), "utf-8")
    if recebidas[-1]["method"] == "initialize":
        diz(id=0, result={"userAgent": "codex"})
    elif recebidas[-1]["method"] == "account/rateLimits/read":
        time.sleep(r.get("trava", 0))
        if r.get("cai"):
            sys.exit(1)
        diz(method="account/rateLimits/updated", params={})
        diz(method="algum/pedido", id=1, params={})
        print("linha solta", flush=True)
        diz(id=1, **({"error": r["erro"]} if "erro" in r else {"result": r["saldo"]}))
(aqui / "saiu").write_text("true", "utf-8")
"""


def grupo(usado, minutos=10080, renova=None, **outros):
    renova = renova or int(time.time()) + 9999
    return {"primary": {"usedPercent": usado, "windowDurationMins": minutos, "resetsAt": renova}, "secondary": None, **outros}


class Pergunta(CasaFalsa):
    def setUp(self):
        super().setUp()
        self.instala("codex", PROGRAMA)
        self.leitor = providers.CodexProvider(lambda *_: None)

    def pergunta(self, **resposta):
        self.grava("AppData/Roaming/npm/resposta.json", resposta)
        leitura = self.leitor.read_once()
        self.leitor._publish(leitura)
        return leitura

    def test_conversa_documentada_e_a_conta_nunca_vai_para_o_disco(self):
        curta = {"usedPercent": 20, "windowDurationMins": 300, "resetsAt": 1_900_000_000}
        saldo = {"accountId": "conta-inventada", "ordinaryUsageAllowed": True, "rateLimitResetCredits": {"availableCount": 2},
                 "rateLimits": grupo(99), "rateLimitsByLimitId": {
                     "codex_outro": grupo(100), "codex": {**grupo(54, credits={"balance": "12.5"}), "secondary": curta}}}
        leitura = self.pergunta(saldo=saldo)
        recebidas = self.anotado("recebidas")
        self.assertEqual([m["method"] for m in recebidas], ["initialize", "initialized", "account/rateLimits/read"])
        self.assertEqual(recebidas[0]["params"]["clientInfo"]["name"], APP_ID)
        self.assertTrue(self.anotado("saiu"))  # a conversa foi fechada e o programa saiu sozinho
        self.assertEqual([(w["id"], w["label"], w["used"]) for w in leitura["windows"]],
                         [("primary", "Weekly limit", .54), ("secondary", "5h limit", .2)])
        self.assertEqual(leitura["windows"][1]["resets_at"], 1_900_000_000_000)
        self.assertEqual((leitura["credits"]["balance"], leitura["credits"]["active"], leitura["early_resets"]), (12.5, False, 2))
        self.assertEqual(left_pct(self.leitor.get(), "codex", "automatic", "gemini"), 46)
        self.assertIn(providers.CodexCredits.key("conta-inventada"), self.gravado())
        self.assertNotIn("inventada", self.gravado() + repr(leitura))

    def test_versao_que_so_manda_o_limite_geral(self):
        leitura = self.pergunta(saldo={"rateLimits": grupo(7, minutos=None)})
        self.assertEqual([(w["label"], w["used"]) for w in leitura["windows"]], [("Current session", .07)])
        self.assertNotIn("early_resets", leitura)

    def test_plano_esgotado(self):
        for saldo, esperado in (
            ({"ordinaryUsageAllowed": False, "rateLimits": grupo(80)}, True),
            ({"rateLimits": grupo(100, rateLimitReachedType="rate_limit_reached")}, True),
            ({"ordinaryUsageAllowed": True, "rateLimits": grupo(100)}, False),
            ({"rateLimits": grupo(99)}, False), ({"rateLimits": grupo(100)}, None),
        ):
            geral = providers._codex_bucket(saldo)
            self.assertIs(providers._codex_reached(saldo, geral, providers.windows_from_codex_bucket(geral)), esperado, saldo)

    def test_motivo_de_cada_falha(self):
        casos = [
            (dict(erro={"code": -32600, "message": "codex account authentication required to read rate limits"}), "needsAuth", "missing"),
            (dict(erro={"code": -32600, "message": "Invalid request: unknown variant `account/rateLimits/read`"}), "error", "update"),
            (dict(erro={"code": -32603, "message": "failed to fetch: error sending request for url"}), "error", "network"),
            (dict(erro={"code": -32603}), "error", "unavailable"),
            (dict(sem_comando=True), "error", "update"), (dict(cai=True), "error", "cli"), (dict(saldo={}), "error", "unavailable"),
            (dict(saldo={"rateLimits": grupo(100, renova=1_600_000_000)}), "error", "waiting"),
        ]
        for resposta, estado, motivo in casos:
            leitura = self.pergunta(**resposta)
            self.assertEqual((leitura["status"], leitura["note"]), (estado, motivo), resposta)
            self.leitor.snapshot = providers.reading()

    def test_programa_travado_e_encerrado(self):
        inicio = time.monotonic()
        with patch.object(providers, "CODEX_TIMEOUT_SECS", 2):
            leitura = self.pergunta(trava=60, saldo={})
        self.assertEqual((leitura["status"], leitura["note"]), ("error", "timeout"))
        self.assertLess(time.monotonic() - inicio, 20)

    def test_repete_sozinho_e_para_quando_o_painel_fecha(self):
        self.grava("AppData/Roaming/npm/resposta.json", {"saldo": {"rateLimits": grupo(30)}})
        chegou, para = threading.Event(), threading.Event()
        leitor = providers.CodexProvider(lambda _, s: s["status"] == "ok" and chegou.set())
        with patch.object(leitor, "_sleep", side_effect=lambda _: para.set()) as espera:
            leitor.start(para)
            self.assertTrue(chegou.wait(20) and para.wait(5))
        espera.assert_called_once_with(300)


class Registros(CasaFalsa):
    def anotacao(self, idade, usado):
        quando = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(time.time() - idade))
        return json.dumps({"timestamp": quando, "payload": {"rate_limits": {
            "primary": {"used_percent": usado, "window_minutes": 10080, "resets_at": time.time() + 9999}}}})

    def test_ultimo_saldo_anotado_pelo_proprio_codex(self):
        linha = json.dumps({"timestamp": "2030-11-27T10:00:00Z", "type": "event_msg", "payload": {
            "type": "token_count", "rate_limits": {
                "primary": {"used_percent": 25.0, "window_minutes": 300, "resets_at": 1_895_876_731},
                "secondary": {"used_percent": 60.0, "window_minutes": 10080, "resets_at": 1_896_000_000}}}})
        ws, anotado = providers.snapshot_from_codex_rollout("lixo rate_limits\n" + linha + "\n")
        self.assertEqual([w["label"] for w in ws], ["5h limit", "Weekly limit"])
        self.assertEqual(anotado, providers.parse_iso_ms("2030-11-27T10:00:00Z"))
        self.assertIsNone(providers.snapshot_from_codex_rollout("nada aqui"))

    def test_reserva_usa_a_conversa_mais_nova_e_so_vale_por_quinze_minutos(self):
        leitor = providers.CodexProvider(lambda *_: None)
        self.assertEqual(leitor.read_once()["status"], "absent")
        pasta = self.casa / ".codex/sessions"
        pasta.mkdir(parents=True)
        self.assertEqual((leitor.read_once()["status"], leitor.read_once()["note"]), ("error", "install"))
        self.grava(".codex/sessions/2026/01/02/rollout-a.jsonl", self.anotacao(9000, 90))
        nova = self.grava(".codex/sessions/2026/01/03/rollout-b.jsonl", self.anotacao(800, 30))
        leitura = leitor.read_once()
        self.assertEqual((leitura["status"], leitura["windows"][0]["used"]), ("ok", .3))
        nova.write_text(self.anotacao(1000, 30), encoding="utf-8")
        self.assertEqual((leitor.read_once()["status"], leitor.read_once()["note"]), ("stale", "install"))

    def test_reserva_nao_passa_na_frente_de_resposta_mais_nova_nem_dos_creditos(self):
        self.grava(".codex/sessions/2026/01/03/rollout-b.jsonl", self.anotacao(60, 30))
        leitor = providers.CodexProvider(lambda *_: None)
        boa = providers.reading("ok", [providers._make_window("primary", "Weekly limit", .5, None)], providers.now_ms())
        leitor.snapshot = boa
        self.assertEqual(leitor.read_once(), boa)
        leitor.snapshot = providers.reading()
        with patch.object(leitor.credits, "in_use", return_value=True):
            self.assertEqual(leitor.read_once()["status"], "error")

    def test_atalho_da_loja_do_windows_nao_serve(self):
        self.grava("AppData/Local/Microsoft/WindowsApps/codex.exe", "")
        with patch.dict("os.environ", {"PATH": str(self.casa / "AppData/Local/Microsoft/WindowsApps")}):
            self.assertIsNone(providers.find_codex())
        certo = self.grava("AppData/Local/Programs/OpenAI/Codex/bin/codex.exe", "")
        self.assertEqual(providers.find_codex(), Path(certo))


if __name__ == "__main__":
    unittest.main()
