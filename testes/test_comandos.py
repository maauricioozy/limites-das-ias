"""O que o programa faz quando as páginas pedem alguma coisa, sem abrir janela."""

import os
import unittest
from unittest.mock import Mock, patch

from apoio import RAIZ, CasaFalsa

from limites import app as aplicativo
from limites import aviso, claude_hooks, config_store
from limites.app import App, Options


class Comandos(CasaFalsa):
    def painel(self, demonstracao=False):
        self.addCleanup(config_store.set_demo, False)
        config_store.set_demo(demonstracao)
        painel = App(RAIZ, Options(demo=demonstracao, offscreen=True))
        self.avisos = []
        painel.emit = lambda nome, dado=None: self.avisos.append((nome, dado))
        painel._update_tray = Mock()
        painel._apply_visibility = Mock()
        painel._place = Mock()
        return painel

    def test_tela_cheia_para_os_visuais_e_a_saida_dela_os_devolve(self):
        painel = self.painel()
        painel._hwnds["pilula"] = None
        leituras = [False] + [True] * 10 + [False]

        def na_frente():
            if len(leituras) == 1:
                painel._stop.set()
            return leituras.pop(0)

        with patch.object(aplicativo, "WATCHDOG_MS", 0), patch.object(aplicativo, "LEAVE_MS", 0), \
                patch.object(painel, "ui"), patch.object(aplicativo, "fullscreen_in_front", side_effect=na_frente):
            painel._watch()
        # Avisa ao entrar, repete depois de dez segundos e avisa ao sair.
        self.assertEqual(self.avisos, [("pausa", True), ("pausa", True), ("pausa", False)])

    def test_trocar_o_visual_nao_perde_nenhuma_outra_escolha(self):
        painel = self.painel()
        painel._save(scale=.8, edge="left", position=.34, monitor="B", pill_providers=["codex"], tray_mode="bars", lang="en")
        antes = painel.cfg.to_dict()
        for visual in (*config_store.THEMES, "mare"):
            opcoes = painel._command("set_option", {"name": "theme", "value": visual})
            self.assertEqual(opcoes["theme"], visual)
            self.assertIn(("options", opcoes), self.avisos)
            self.assertEqual(config_store.load_config().to_dict(), {**antes, "theme": visual})

    def test_pedido_desconhecido_e_recusado(self):
        painel = self.painel()
        with self.assertRaises(ValueError):
            painel._command("apagar_tudo", {})
        for nome in ("monitor", "edge", "inventada", None):
            with self.assertRaises(ValueError):
                painel._command("set_option", {"name": nome, "value": 1})
        with self.assertRaises(KeyError):
            painel._command("open_link", {"id": "https://exemplo.com"})

    def test_disco_recusou_a_escolha(self):
        painel = self.painel()
        painel._command("set_option", {"name": "theme", "value": "duna"})
        self.avisos.clear()
        with patch.object(config_store, "atomic_write_json", side_effect=OSError("disco cheio")), \
                self.assertRaises(OSError) as erro:
            painel._command("set_option", {"name": "theme", "value": "mare"})
        self.assertEqual(str(erro.exception), "save")
        self.assertEqual((painel.cfg.theme, config_store.load_config().theme, self.avisos), ("duna", "duna", []))

    def test_arquivo_que_voltou_a_abrir_nao_e_trocado_pelo_padrao(self):
        self.grava("dados/config.json", '{"theme": "neve", "scale"')
        painel = self.painel()
        self.assertEqual(painel.cfg.theme, "mare")
        self.grava("dados/config.json", {"theme": "neve", "scale": .7})
        painel._command("set_option", {"name": "tray_mode", "value": "bars"})
        cfg = config_store.load_config()
        self.assertEqual((cfg.theme, cfg.scale, cfg.tray_mode), ("neve", .7, "bars"))

    def test_nunca_somem_a_pilula_e_a_bandeja_juntas(self):
        painel = self.painel()
        painel._command("set_option", {"name": "tray_visible", "value": False})
        opcoes = painel._command("set_option", {"name": "pill_visible", "value": False})
        self.assertEqual((opcoes["pill_visible"], opcoes["tray_visible"]), (False, True))

    def test_sessoes_comecam_desligadas_e_somem_ao_desligar(self):
        painel = self.painel()
        painel._on_hook("running", "abcd", "C:/loja")
        self.assertEqual(painel._command("get_pill", {})["state"]["sessions"], [])
        painel._command("set_option", {"name": "show_sessions", "value": True})
        painel._on_hook("running", "abcd", "C:/loja")
        self.assertEqual(painel._command("get_pill", {})["state"]["sessions"][0]["title"], "loja · abcd")
        painel._command("set_option", {"name": "show_sessions", "value": False})
        self.assertEqual(painel._command("get_pill", {})["state"]["sessions"], [])

    def test_demonstracao_nao_le_conta_nem_mexe_no_computador(self):
        with patch.object(aplicativo.providers, "ClaudeProvider") as leitor, \
                patch.object(aplicativo.autostart, "set_enabled") as inicio, patch.object(claude_hooks, "install") as ganchos:
            painel = self.painel(demonstracao=True)
            for pedido in ("set_autostart", "set_hooks"):
                with self.assertRaises(ValueError) as erro:
                    painel._command(pedido, {"on": True})
                self.assertEqual(str(erro.exception), "demo")
            for parte in (leitor, inicio, ganchos):
                parte.assert_not_called()
        dados = painel._command("get_settings", {})
        self.assertEqual((dados["demo"], dados["hooks"], dados["autostart"]), (True, "off", False))
        self.assertEqual([p["left"] for p in dados["providers"]], [72, 46, 88])
        self.assertEqual(len(painel._command("get_pill", {})["state"]["sessions"]), 3)

    def test_atualizar_na_demonstracao_passa_as_cenas(self):
        painel = self.painel(demonstracao=True)
        vistos = []
        for _ in range(4):
            vistos.append([painel._left(pid) for pid in config_store.PROVIDER_IDS])
            painel._command("refresh", {})
        self.assertEqual(vistos, [[72, 46, 88], [12, 0, 0], [None, None, None], [72, 46, 88]])
        self.assertEqual([nome for nome, _ in self.avisos], ["reading"] * 12)

    def test_atualizar_de_verdade_chama_os_tres_leitores(self):
        painel = self.painel()
        painel.providers = {pid: Mock() for pid in config_store.PROVIDER_IDS}
        painel._command("refresh", {})
        for leitor in painel.providers.values():
            leitor.request_refresh.assert_called_once_with()
        painel._command("set_hot", {"rects": [[1, 2, 3, 4]], "expanded": True})
        painel.providers["antigravity"].request_hover_refresh.assert_called_once_with()

    def test_ganchos_respondem_com_a_situacao_ou_o_motivo(self):
        painel = self.painel()
        self.assertEqual(painel._command("set_hooks", {"on": True})(), "on")
        self.assertIn(aviso.MARK, (self.casa / ".claude/settings.json").read_text("utf-8"))
        self.assertEqual(painel._command("set_hooks", {"on": False})(), "off")
        self.grava(".claude/settings.json", "{quebrado")
        with self.assertRaises(claude_hooks.HookError) as erro:
            painel._command("set_hooks", {"on": True})()
        self.assertEqual(str(erro.exception), "unreadable")

    def test_voltar_ao_lugar_padrao(self):
        painel = self.painel()
        painel._drop("top", .1, "B")
        self.assertEqual((painel.cfg.edge, painel.cfg.position, painel.cfg.monitor), ("top", .1, "B"))
        painel._command("reset_position", {})
        self.assertEqual((painel.cfg.edge, painel.cfg.position, painel.cfg.monitor), ("right", .5, ""))
        self.assertEqual(self.avisos, [("edge", "top"), ("edge", "right")])

    def test_dica_da_bandeja_cabe_no_windows(self):
        painel = self.painel(demonstracao=True)
        painel._command("set_option", {"name": "lang", "value": "pt"})
        valores = [("claude", 72), ("codex", None), ("antigravity", 100)]
        self.assertEqual(painel._tray_tip(valores).splitlines(), [
            "Limites das IAs (demonstração)", "Claude: restam 72%", "Codex: sem leitura", "Antigravity: restam 100%"])
        self.assertLess(len(painel._tray_tip(valores)), 128)
        self.assertTrue(painel._command("tray_preview", {"mode": "bars", "providers": ["claude"]}).startswith("data:image/png"))
        self.assertIsNone(painel._command("tray_preview", {"mode": "off", "providers": ["claude"]}))

    def test_so_abre_enderecos_da_lista_e_a_pasta_de_dados(self):
        painel = self.painel()
        with patch.object(os, "startfile") as abre:
            for idioma in ("pt", "en"):
                painel._command("set_option", {"name": "lang", "value": idioma})
                for nome, endereco in aplicativo.LINKS.items():
                    self.assertTrue(endereco.startswith("https://"))
                    painel._command("open_link", {"id": nome})
                    abre.assert_called_with(endereco.replace("{lang}", idioma))
            painel._command("open_data_dir", {})
        abre.assert_called_with(str(self.dados))
        self.assertTrue(self.dados.is_dir())


class Aberto(CasaFalsa):
    def test_segunda_abertura_percebe_a_primeira(self):
        nome = f".Teste{os.getpid()}.trava"
        self.assertTrue(aplicativo.claim_instance(nome))
        self.assertFalse(aplicativo.claim_instance(nome))

    def test_fecha_o_painel_aberto_a_pedido_do_instalador(self):
        self.addCleanup(config_store.set_demo, False)
        config_store.set_demo(True)
        painel, linha = self.abre_painel(Options(demo=True, offscreen=True))
        procura = aplicativo._central
        # só a janela deste teste: um painel aberto neste computador continua aberto
        with patch.object(aplicativo, "_central", lambda sufixo: None if sufixo else procura(painel.options.suffix)):
            self.assertTrue(aplicativo.close_running(5))
            linha.join(5)
            self.assertTrue(painel._stop.is_set())
            self.assertTrue(aplicativo.close_running(0))

    def test_demonstracao_e_painel_convivem(self):
        nomes = {Options().suffix, Options(demo=True).suffix, Options(offscreen=True).suffix}
        self.assertEqual(len(nomes), 3)


if __name__ == "__main__":
    unittest.main()
