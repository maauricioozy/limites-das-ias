"""Abrir com o Windows, usando uma chave de registro só do teste."""

import os
import unittest
import winreg
from pathlib import Path
from unittest.mock import patch

from apoio import RAIZ  # noqa: F401  (põe a pasta do programa no caminho)

from limites import autostart

CHAVE = rf"Software\LimitesDasIAs-Teste-{os.getpid()}"
ENTRADA = Path(r"C:\Programas da Ana\limites-das-ias\limites.pyw")


class AbrirComOWindows(unittest.TestCase):
    def setUp(self):
        for nome, valor in (("RUN_KEY", rf"{CHAVE}\Run"), ("APPROVED_KEY", rf"{CHAVE}\Approved")):
            troca = patch.object(autostart, nome, valor)
            troca.start()
            self.addCleanup(troca.stop)
        self.addCleanup(self.apaga)

    @staticmethod
    def apaga():
        for chave in (rf"{CHAVE}\Run", rf"{CHAVE}\Approved", CHAVE):
            try:
                winreg.DeleteKey(winreg.HKEY_CURRENT_USER, chave)
            except FileNotFoundError:
                pass

    def test_liga_e_desliga(self):
        self.assertFalse(autostart.is_enabled())
        self.assertTrue(autostart.set_enabled(True, ENTRADA))
        with winreg.OpenKey(winreg.HKEY_CURRENT_USER, autostart.RUN_KEY) as chave:
            self.assertEqual(winreg.QueryValueEx(chave, autostart.VALUE)[0], autostart.launch_command(ENTRADA))
        self.assertFalse(autostart.set_enabled(False, ENTRADA))
        self.assertFalse(autostart.set_enabled(False, ENTRADA))

    def test_percebe_quem_desligou_pelo_gerenciador_de_tarefas(self):
        autostart.set_enabled(True, ENTRADA)
        for primeiro, ligado in ((3, False), (2, True)):
            with winreg.CreateKey(winreg.HKEY_CURRENT_USER, autostart.APPROVED_KEY) as chave:
                winreg.SetValueEx(chave, autostart.VALUE, 0, winreg.REG_BINARY, bytes([primeiro]) + bytes(11))
            self.assertEqual(autostart.is_enabled(), ligado)
        self.assertTrue(autostart.set_enabled(True, ENTRADA))

    def test_comando_abre_sem_janela_preta_e_aceita_espaco_no_caminho(self):
        self.assertEqual(
            autostart.launch_command(ENTRADA, r"C:\Python 313\python.exe"),
            r'"C:\Python 313\pythonw.exe" -I -X utf8 "C:\Programas da Ana\limites-das-ias\limites.pyw"')


if __name__ == "__main__":
    unittest.main()
