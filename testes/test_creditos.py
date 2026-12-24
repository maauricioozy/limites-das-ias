"""Quanto dos créditos do Codex foi usado depois que o plano acabou, comparando leituras inventadas."""

import unittest

from apoio import CasaFalsa

from limites import providers

SEMANA = 604_800_000


class Creditos(CasaFalsa):
    def setUp(self):
        super().setUp()
        self.arquivo = self.casa / "codex-creditos.json"
        self.conta = providers.CodexCredits(self.arquivo)
        self.agora = providers.now_ms()
        self.fim = self.agora + 600_000_000

    def le(self, saldo, conta="conta-A", acabou=True, renova=None, ilimitado=False):
        self.agora += 1000
        janelas = [providers._make_window("primary", "Weekly limit", 1.0, renova or self.fim)]
        return self.conta.observe(conta, {"balance": saldo, "unlimited": ilimitado}, acabou, janelas, self.agora)

    def test_primeira_leitura_sem_plano_e_o_ponto_de_partida_e_recarga_nao_apaga_o_gasto(self):
        self.assertFalse(self.le(510, acabou=False)["active"])
        primeira = self.le("500")
        self.assertEqual((primeira["spent"], primeira["active"]), (0, True))
        self.assertEqual(self.le("462")["spent"], 38)
        self.assertIsNone(self.le(None)["balance"])
        self.assertEqual(self.le(962)["spent"], 38)
        self.conta = providers.CodexCredits(self.arquivo)  # o app fechou e abriu de novo
        ultima = self.le("950.00")
        self.assertEqual(ultima["spent"], 50)
        self.assertEqual(primeira["since"], ultima["since"])
        self.assertEqual(self.le("949.999")["spent"], 50.001)
        acabaram = self.le(0)
        self.assertEqual((acabaram["balance"], acabaram["active"]), (0, True))
        self.assertNotIn("conta-A", self.arquivo.read_text("utf-8"))

    def test_quem_nao_tem_credito_ve_o_plano_esgotado(self):
        for vazio in (0, "0", None):
            self.assertEqual([self.le(vazio)[campo] for campo in ("active", "spent")], [False, None])
        self.assertFalse(self.conta.in_use())

    def test_creditos_correndo_ate_a_renovacao(self):
        self.assertFalse(self.conta.in_use())
        self.le(100)
        self.assertTrue(self.conta.in_use())
        self.le(100, acabou=False)
        self.assertFalse(self.conta.in_use())

    def test_saldo_ausente_e_ilimitado_nao_viram_zero(self):
        self.le("1.3")
        for ruim in (None, False, "", "NaN", "Infinity", "-1", {}, "inválido"):
            self.assertIsNone(self.le(ruim)["balance"])
        self.assertEqual(self.le("1.1")["spent"], .2)
        ilimitado = self.le("0", ilimitado=True)
        self.assertEqual([ilimitado[c] for c in ("unlimited", "active", "spent", "balance")], [True, True, None, None])

    def test_contas_separadas_ciclo_vencido_e_arquivo_estragado(self):
        self.le(100)
        self.assertEqual((self.le(15, conta="")["balance"], self.le(15, conta="")["spent"]), (15, None))
        self.assertEqual(self.le(15, "conta-B")["spent"], 0)
        self.assertEqual(self.le(95, renova=self.fim + 3000)["spent"], 5)
        self.assertEqual(self.le(14, "conta-B")["spent"], 1)
        self.assertIsNone(self.le(89, renova=self.agora - 1))
        self.assertEqual(self.le(80, renova=self.fim + SEMANA)["spent"], 0)
        self.assertIsNone(self.le(70))
        self.arquivo.write_text("{", "utf-8")
        self.assertEqual(providers.CodexCredits(self.arquivo).accounts, {})

    def test_soma_atravessa_a_pausa_da_janela_de_cinco_horas(self):
        curta = providers._make_window("primary", "5h limit", .95, self.agora + 18_000_000)
        semana = providers._make_window("secondary", "Weekly limit", .50, self.fim)

        def le(saldo, acabou):
            self.agora += 1000
            return self.conta.observe("A", {"balance": saldo}, acabou, [curta, semana], self.agora)

        le(100, False)
        curta["used"] = 1.0
        self.assertEqual(le(99, True)["resets_at"], curta["resets_at"])
        self.assertEqual(le(94, True)["spent"], 5)
        le(93, False)
        self.assertEqual(le(80, True)["spent"], 5)
        self.agora += 19_000_000
        curta["resets_at"] += 19_000_000
        self.assertEqual(le(60, True)["spent"], 5)
        self.assertEqual(le(59, True)["spent"], 6)

    def test_sem_saber_se_o_plano_acabou_nao_comeca_a_contar(self):
        self.assertEqual([self.le(20, acabou=None)[campo] for campo in ("active", "spent")], [False, None])


if __name__ == "__main__":
    unittest.main()
