import json
import os
import re
import time
import unittest
from unittest.mock import patch

from apoio import RAIZ, CasaFalsa, janela

from limites import config_store
from limites.config_store import Config, left_pct, load_config, ring_window, save_config


class Configuracao(CasaFalsa):
    def setUp(self):
        super().setUp()
        self.arquivo = self.casa / "config.json"

    def test_visual_ausente_ou_desconhecido_volta_ao_mare(self):
        for bruto in ({}, {"theme": "lunar"}, {"theme": []}):
            self.grava("config.json", bruto)
            self.assertEqual(load_config(self.arquivo).theme, "mare")

    def test_menu_tem_os_mesmos_visuais_que_a_configuracao_aceita(self):
        lista = (RAIZ / "limites/ui/temas.js").read_text("utf-8").split("const list=[", 1)[1].split("];", 1)[0]
        nomes = re.findall(r"^\s*\['([a-z]+)',", lista, re.MULTILINE)
        self.assertEqual(tuple(nomes), config_store.THEMES)
        self.assertEqual(len(set(nomes)), 26)

    def test_valor_do_tipo_errado_nao_derruba_os_outros(self):
        self.grava("config.json", {
            "theme": "neon", "scale": "grande", "position": True, "edge": 3, "monitor": None,
            "pill_visible": "sim", "pill_providers": ["codex", "cursor", 7, "codex"], "tray_providers": "claude",
        })
        cfg = load_config(self.arquivo)
        self.assertEqual((cfg.theme, cfg.scale, cfg.position, cfg.edge), ("neon", 1.0, 0.5, "right"))
        self.assertEqual((cfg.monitor, cfg.pill_visible), ("", True))
        self.assertEqual((cfg.pill_providers, cfg.tray_providers), (["codex"], []))

    def test_limites_da_escala_e_um_dos_dois_sempre_visivel(self):
        save_config(Config(scale=0.05, position=7, pill_visible=False, tray_visible=False), self.arquivo)
        cfg = load_config(self.arquivo)
        self.assertEqual((cfg.scale, cfg.position), (config_store.SCALE_MIN, 1.0))
        self.assertTrue(cfg.tray_visible)

    def test_arquivo_ilegivel_ganha_copia_e_nao_e_regravado_ao_abrir(self):
        self.grava("config.json", "{quebrado")
        self.assertEqual(load_config(self.arquivo), Config())
        self.assertTrue(config_store.is_load_degraded())
        copias = list(self.casa.glob("config.json.ilegivel-*"))
        self.assertEqual([c.read_text("utf-8") for c in copias], ["{quebrado"])
        self.assertEqual(self.arquivo.read_text("utf-8"), "{quebrado")

    def test_gravacao_que_falha_avisa_e_mantem_o_arquivo(self):
        self.assertTrue(save_config(Config(theme="neve"), self.arquivo))
        with patch.object(config_store.os, "replace", side_effect=OSError("disco cheio")):
            self.assertFalse(save_config(Config(theme="lava"), self.arquivo))
        self.assertEqual(load_config(self.arquivo).theme, "neve")
        self.assertEqual([p.name for p in self.casa.glob("config.json*")], ["config.json"])

    def test_demonstracao_guarda_as_escolhas_em_outra_pasta(self):
        self.addCleanup(config_store.set_demo, False)
        save_config(Config(theme="chip"))
        config_store.set_demo(True)
        self.assertEqual(load_config().theme, "mare")
        save_config(Config(theme="vinil"))
        config_store.set_demo(False)
        self.assertEqual(load_config().theme, "chip")

    def test_sem_a_variavel_os_dados_ficam_no_appdata(self):
        del os.environ["LIMITES_DADOS"]
        self.assertEqual(config_store.data_dir(), self.casa / "AppData/Roaming/limites-das-ias")
        self.assertEqual(config_store.webview_dir(), self.casa / "AppData/Local/limites-das-ias/webview")

    def test_registro_nao_cresce_sem_fim(self):
        self.grava("dados/registro.txt", "x" * 600_000)
        config_store.applog("linha nova")
        self.assertLess(len(self.registro()), 200)
        self.assertTrue((self.dados / "registro-anterior.txt").is_file())


class NumeroDoMedidor(unittest.TestCase):
    def test_claude_mostra_a_semana_mais_apertada(self):
        ws = [janela("session", .1), janela("weekly_all", .4), janela("weekly_scoped", .7)]
        self.assertEqual(ring_window("claude", ws, "automatic", "gemini")["id"], "weekly_scoped")
        self.assertEqual(ring_window("claude", ws[:1], "automatic", "gemini")["id"], "session")

    def test_codex_mostra_a_semana_e_na_falta_dela_a_primeira_janela(self):
        horas, semana, mes = ({**janela("primary", .9), "label": "5h limit"}, {**janela("secondary", .2), "label": "Weekly limit"},
                              {**janela("primary", .1), "label": "Monthly limit"})
        for ws, esperada in (([horas, semana], semana), ([semana], semana), ([horas], horas), ([mes], mes), ([], None)):
            self.assertEqual(ring_window("codex", ws, "automatic", "gemini"), esperada)

    def test_antigravity_prefere_a_semana_e_respeita_a_escolha(self):
        ws = [janela("gemini-weekly", .03), janela("gemini-5h", 0), janela("3p-weekly", .5), janela("3p-5h", .9)]
        casos = {("automatic", "gemini"): "gemini-weekly", ("5h", "gemini"): "gemini-5h", ("weekly", "3p"): "3p-weekly",
                 ("5h", "3p"): "3p-5h"}
        for (limite, modelo), esperado in casos.items():
            self.assertEqual(ring_window("antigravity", ws, limite, modelo)["id"], esperado)
        zerados = [janela("gemini-weekly", 1), janela("gemini-5h", 1)]
        self.assertEqual(ring_window("antigravity", zerados, "automatic", "gemini")["id"], "gemini-weekly")

    def test_numero_velho_vencido_ou_com_falha_nunca_aparece_como_atual(self):
        agora = int(time.time() * 1000)
        boa = {"status": "ok", "fetched_at": agora, "windows": [janela("primary", .054, agora + 60_000)]}
        def resta(**mudou):
            return left_pct({**boa, **mudou}, "codex", "automatic", "gemini")
        self.assertEqual(resta(), 95)
        self.assertEqual(resta(windows=[janela("primary", 1.7)]), 0)
        self.assertIsNone(resta(fetched_at=agora - config_store.FRESH_MS - 1))
        self.assertIsNone(resta(fetched_at=agora + 60_000))
        self.assertIsNone(resta(status="stale"))
        self.assertIsNone(resta(windows=[]))
        self.assertIsNone(resta(windows=[janela("primary", .1, agora - 1)]))


class Idioma(unittest.TestCase):
    def test_os_dois_idiomas_tem_os_mesmos_textos(self):
        self.assertEqual(config_store._TEXT["pt"].keys(), config_store._TEXT["en"].keys())
        self.assertEqual(config_store.tr("pt", "left", n=72), "restam 72%")
        self.assertEqual(config_store.tr("en", "left", n=72), "72% left")

    def test_automatico_segue_o_idioma_das_telas_do_windows(self):
        with patch.object(config_store, "ctypes") as windows:
            for codigo, esperado in ((0x0416, "pt"), (0x0816, "pt"), (0x0409, "en"), (0x040C, "en")):
                windows.windll.kernel32.GetUserDefaultUILanguage.return_value = codigo
                self.assertEqual(config_store.resolved_lang("auto"), esperado)

    def test_relogio_de_12_ou_24_horas(self):
        for formato, esperado in (("HH:mm", True), ("H'h'mm", True), ("h:mm tt", False), ("'Hora' h:mm", False)):
            self.assertEqual(config_store.is_24h_pattern(formato), esperado)


if __name__ == "__main__":
    unittest.main()
