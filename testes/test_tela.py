"""Lugar da pílula na tela, onde o clique passa direto e o desenho da bandeja."""

import ctypes
import struct
import unittest
from ctypes import wintypes
from xml.etree import ElementTree

from apoio import RAIZ

from limites import tray_gfx, win32_webview
from limites.config_store import PROVIDER_IDS
from limites.win32_com import call
from limites.win32_webview import Monitor

TELA = (0, 0, 1920, 1040)
PRINCIPAL = Monitor("A", (0, 0, 1920, 1080), TELA, True, 1.0)
AO_LADO = Monitor("B", (1920, 0, 2560, 1440), (1920, 0, 2560, 1400), False, 1.5)


class NavegadorEmbutido(unittest.TestCase):
    def test_o_webview2_abre_sem_encontrar_nenhum_endereco_na_internet(self):
        opcoes = win32_webview.environment_options()

        def le(posicao):
            texto = ctypes.c_void_p()
            self.assertEqual(call(opcoes.ptr, posicao, (ctypes.POINTER(ctypes.c_void_p), ctypes.byref(texto))), 0)
            self.addCleanup(win32_webview.ole32.CoTaskMemFree, texto)
            return ctypes.wstring_at(texto.value) if texto.value else ""

        self.assertEqual([le(p) for p in (3, 5, 7)], ['--host-resolver-rules="MAP * ~NOTFOUND"', "", "131.0.2903.40"])


class Lugar(unittest.TestCase):
    def test_encosta_na_borda_e_nunca_sai_da_area_livre(self):
        casos = {("right", .5): (1560, 260), ("right", 0): (1560, 0), ("right", 1): (1560, 520), ("left", .5): (0, 260),
                 ("top", .5): (780, 0), ("bottom", .5): (780, 520), ("bottom", 1): (1560, 520)}
        for (borda, posicao), esperado in casos.items():
            self.assertEqual(win32_webview.edge_position(borda, posicao, TELA, (360, 520)), esperado, borda)

    def test_soltar_escolhe_a_borda_mais_perto(self):
        casos = {(1900, 520): ("right", .5), (10, 260): ("left", .25), (960, 15): ("top", .5), (480, 1030): ("bottom", .25),
                 (1919, 5000): ("bottom", .9995)}
        for (x, y), (borda, posicao) in casos.items():
            achada, onde = win32_webview.nearest_edge(x, y, TELA)
            self.assertEqual(achada, borda)
            self.assertAlmostEqual(onde, posicao, places=3)

    def test_janela_acompanha_a_escala_e_cabe_em_tela_pequena(self):
        self.assertEqual(win32_webview.window_size("right", PRINCIPAL), (384, 520))
        self.assertEqual(win32_webview.window_size("top", AO_LADO), (1140, 840))
        pequena = Monitor("C", (0, 0, 1366, 768), (0, 0, 1366, 720), True, 1.5)
        self.assertEqual(win32_webview.window_size("left", pequena), (576, 720))

    def test_monitor_desligado_volta_para_o_principal(self):
        monitores = [AO_LADO, PRINCIPAL]
        self.assertIs(win32_webview.pick_monitor(monitores, "B"), AO_LADO)
        self.assertIs(win32_webview.pick_monitor(monitores, "sumiu"), PRINCIPAL)
        self.assertIsNone(win32_webview.pick_monitor([], "B"))
        self.assertEqual(win32_webview.rect_distance(AO_LADO.rect, 1917, 1444), 5)

    def test_clique_passa_direto_fora_da_pilula_do_cartao_e_do_caminho_entre_eles(self):
        pilula, cartao = [300, 200, 50, 120], [40, 150, 240, 260]
        def pega(x, y, *areas):
            return win32_webview.cursor_in_hot(list(areas), x, y, (360, 520))
        self.assertTrue(pega(320, 250, pilula))
        self.assertTrue(pega(292, 250, pilula))
        self.assertFalse(pega(280, 250, pilula))
        self.assertTrue(pega(290, 390, pilula, cartao))
        self.assertFalse(pega(20, 100, pilula, cartao))
        self.assertFalse(pega(365, 250, pilula))
        self.assertFalse(pega(320, 250))

    def test_tela_cheia_e_so_jogo_ou_video_que_cobre_o_monitor(self):
        tela, solta, maximizada = wintypes.RECT(0, 0, 1920, 1080), 0x90000000, 0x11CF0000
        def cheia(lados=(0, 0, 1920, 1080), estilo=solta, camada=0, tipo="SDL_app"):
            return win32_webview.is_fullscreen(wintypes.RECT(*lados), tela, estilo, camada, tipo)
        self.assertTrue(cheia())
        self.assertTrue(cheia((-2, -2, 1922, 1082)))
        self.assertFalse(cheia((0, 0, 1920, 1040)))
        self.assertFalse(cheia((-8, -8, 1928, 1088), maximizada))
        for tipo in win32_webview.SHELL_CLASSES:
            self.assertFalse(cheia(tipo=tipo), tipo)
        for camada in (win32_webview.WS_EX_TOOLWINDOW, win32_webview.WS_EX_TRANSPARENT, win32_webview.WS_EX_NOACTIVATE):
            self.assertFalse(cheia(camada=camada))
        self.assertIn(win32_webview.fullscreen_in_front(), (True, False))

    def test_area_estragada_vinda_da_pagina_e_ignorada(self):
        bruto = [[1, 2, 3, 4], [1, 2, 3], "a", [1, 2, float("nan"), 4], [True, 1, 1, 1], None]
        self.assertEqual(win32_webview.hot_rects(bruto), [[1.0, 2.0, 3.0, 4.0]])
        self.assertEqual(win32_webview.hot_rects({"x": 1}), [])


class Bandeja(unittest.TestCase):
    def ponto(self, rgba, x, y):
        inicio = (y * tray_gfx.SIZE + x) * 4
        return tuple(rgba[inicio:inicio + 4])

    def test_barra_tem_a_altura_e_a_cor_do_que_resta(self):
        rgba = tray_gfx.bars_rgba([100, 50, 20])
        self.assertEqual([self.ponto(rgba, x, 31)[:3] for x in (5, 16, 27)], [tray_gfx.band_color(v) for v in (100, 50, 20)])
        self.assertEqual([self.ponto(rgba, x, 4)[3] for x in (5, 16, 27)], [255, 45, 45])
        self.assertEqual(len({tray_gfx.band_color(v) for v in (51, 50, 20)}), 3)

    def test_sem_leitura_vira_traco_cinza_e_nao_zero(self):
        for desenho in (tray_gfx.numbers_rgba, tray_gfx.bars_rgba):
            self.assertNotEqual(desenho([None]), desenho([0]))
            cores = {self.ponto(desenho([None]), x, y)[:3] for x in range(32) for y in range(32)}
            self.assertEqual(cores - {(0, 0, 0)}, {tray_gfx.GRAY})

    def test_numeros_cabem_inteiros(self):
        for valores in ([100], [0], [72, 46], [100, 100], [7, None], [250], [-3]):
            rgba = tray_gfx.numbers_rgba(valores)
            self.assertEqual(len(rgba), 32 * 32 * 4)
            self.assertTrue(any(self.ponto(rgba, x, y)[:3] == tray_gfx.WHITE for x in range(32) for y in range(32)))

    def test_desligado_ou_sem_servico_mostra_o_icone_do_app(self):
        self.assertIsNone(tray_gfx.tray_rgba("off", [50]))
        self.assertIsNone(tray_gfx.tray_rgba("numbers", []))
        self.assertEqual(tray_gfx.tray_rgba("bars", [50]), tray_gfx.bars_rgba([50]))

    def test_vira_imagem_e_icone_do_windows(self):
        rgba = tray_gfx.numbers_rgba([72, 46])
        png = tray_gfx.png_bytes(rgba)
        self.assertEqual((png[:8], struct.unpack(">II", png[16:24])), (b"\x89PNG\r\n\x1a\n", (32, 32)))
        self.assertTrue(tray_gfx.rgba_to_data_url(rgba).startswith("data:image/png;base64,iVBOR"))
        icone = tray_gfx.rgba_to_hicon(rgba)
        self.assertTrue(icone)
        tray_gfx.destroy_hicon(icone)
        self.assertIsNone(tray_gfx.rgba_to_hicon(rgba[:-4]))

    def test_icone_do_app_abre_no_windows(self):
        carrega = ctypes.WinDLL("user32").LoadImageW
        carrega.argtypes = [wintypes.HINSTANCE, wintypes.LPCWSTR, wintypes.UINT, ctypes.c_int, ctypes.c_int, wintypes.UINT]
        carrega.restype = wintypes.HANDLE
        icone = carrega(None, str(RAIZ / "limites/assets/icone.ico"), 1, 16, 16, 0x10)
        self.assertTrue(icone)
        tray_gfx.destroy_hicon(icone)

    def test_simbolos_sao_desenhos_sem_codigo_nem_endereco(self):
        simbolos = tray_gfx.collect_glyphs(RAIZ / "limites" / "assets")
        self.assertEqual(tuple(simbolos), PROVIDER_IDS)
        for texto in simbolos.values():
            for no in ElementTree.fromstring(texto).iter():
                self.assertNotIn(no.tag.rpartition("}")[2], ("script", "foreignObject", "image", "a", "use"))
                self.assertFalse([a for a in no.attrib if a.lower().startswith("on") or a.endswith("href")])


if __name__ == "__main__":
    unittest.main()
