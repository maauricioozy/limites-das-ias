"""Instala, atualiza e remove de verdade, com uma pasta de usuário inventada, com espaço e acento no nome.

Só roda com LIMITES_TESTE_INSTALADOR=1, porque passa pelo registro do usuário atual: a lista de aplicativos instalados e
a abertura com o Windows. Desfaz tudo no fim e não começa se o painel já estiver instalado neste usuário.
"""

import ctypes
import json
import os
import shutil
import subprocess
import sys
import unittest
import winreg

from apoio import RAIZ, CasaFalsa

from limites import autostart, claude_hooks, win32_webview

POWERSHELL = os.path.join(os.environ["SystemRoot"], r"System32\WindowsPowerShell\v1.0\powershell.exe")
REMOVER = r"Software\Microsoft\Windows\CurrentVersion\Uninstall\limites-das-ias"
MEU = {"type": "command", "command": "echo olá"}


def registro(chave, nome):
    try:
        with winreg.OpenKey(winreg.HKEY_CURRENT_USER, chave) as aberta:
            return winreg.QueryValueEx(aberta, nome)[0]
    except OSError:
        return None


def arquivos(pasta):
    return sorted(str(p.relative_to(pasta)) for p in pasta.rglob("*") if ".git" not in p.parts)


@unittest.skipUnless(os.environ.get("LIMITES_TESTE_INSTALADOR") == "1", "defina LIMITES_TESTE_INSTALADOR=1")
class Instalador(CasaFalsa):
    def setUp(self):
        if registro(REMOVER, "InstallLocation") or registro(autostart.RUN_KEY, autostart.VALUE):
            self.skipTest("o painel está instalado neste usuário do Windows")
        if not win32_webview.webview_runtime_version(ctypes.WinDLL(str(RAIZ / r"limites\webview2\WebView2Loader.dll"))):
            self.skipTest("este Windows não tem o WebView2")
        super().setUp()
        self.casa = self.casa / "Zé da Ação"
        self.menu = self.casa / r"AppData\Roaming\Microsoft\Windows\Start Menu\Programs"
        self.local = self.casa / r"AppData\Local"
        self.programa = self.local / r"Programs\limites-das-ias"
        self.escolhas = self.casa / r"AppData\Roaming\limites-das-ias"
        self.local.mkdir(parents=True)  # sem ela, o PowerShell grava o cache dele na pasta de onde foi chamado
        os.environ.update(USERPROFILE=str(self.casa), HOME=str(self.casa), HOMEDRIVE=str(self.casa)[:2],
                          HOMEPATH=str(self.casa)[2:], APPDATA=str(self.casa / r"AppData\Roaming"),
                          LOCALAPPDATA=str(self.local))
        os.environ["PATH"] += os.pathsep + sys.base_prefix  # o instalador precisa achar um Python, e nunca pedir ao winget
        del os.environ["LIMITES_DADOS"]
        self.antes = arquivos(RAIZ)
        self.addCleanup(self.desfaz)

    def desfaz(self):
        self.assertEqual(arquivos(RAIZ), self.antes)  # instalar não suja a pasta baixada
        try:
            winreg.DeleteKey(winreg.HKEY_CURRENT_USER, REMOVER)
        except FileNotFoundError:
            pass
        with winreg.OpenKey(winreg.HKEY_CURRENT_USER, autostart.RUN_KEY, 0, winreg.KEY_SET_VALUE) as chave:
            try:
                winreg.DeleteValue(chave, autostart.VALUE)
            except FileNotFoundError:
                pass

    def roda(self, linha, respostas=""):
        """Devolve o código de saída e o que apareceu na tela."""
        saida = subprocess.run(linha, input=respostas.encode(), capture_output=True, timeout=120, cwd=self.casa)
        return saida.returncode, (saida.stdout + saida.stderr).decode("utf-8", "replace")

    def abre(self, nome, *opcoes, respostas="", pasta=RAIZ):
        partes = " ".join(f'"{p}"' for p in (pasta / nome, "-Idioma", "pt", *opcoes))
        return self.roda(f'cmd.exe /d /s /c "{partes}"', respostas)

    def instala(self, *opcoes):
        codigo, tela = self.abre("Instalar.cmd", "-Python", sys.base_prefix + r"\python.exe", "-Silencioso", *opcoes)
        self.assertEqual(codigo, 0, tela)

    def atalhos(self):
        comando = (
            "[Console]::OutputEncoding = [Text.Encoding]::UTF8; $s = New-Object -ComObject WScript.Shell;"
            "ConvertTo-Json -Compress @(Get-ChildItem -LiteralPath $env:MENU -Filter *.lnk | ForEach-Object {"
            " $a = $s.CreateShortcut($_.FullName); ,@($_.BaseName, $a.TargetPath, $a.Arguments) })")
        saida = subprocess.run([POWERSHELL, "-NoProfile", "-Command", comando], capture_output=True, timeout=60,
                               cwd=self.casa, env={**os.environ, "MENU": str(self.menu)})
        return {nome: (alvo, opcoes) for nome, alvo, opcoes in json.loads(saida.stdout.decode("utf-8") or "[]")}

    def assert_limpo(self):
        self.assertFalse(self.programa.exists())
        self.assertFalse((self.local / "limites-das-ias").exists())
        self.assertEqual(self.atalhos(), {})
        self.assertIsNone(registro(REMOVER, "InstallLocation"))
        self.assertIsNone(registro(autostart.RUN_KEY, autostart.VALUE))

    def test_1_dois_cliques_do_comeco_ao_fim(self):
        # continuar? sim. Abrir com o Windows? sim. Abrir agora? não.
        codigo, tela = self.abre("Instalar.cmd", respostas="s\ns\nn\n")
        self.assertEqual(codigo, 0, tela)
        self.assertIn("Instalado.", tela)
        self.assertEqual(sorted(p.name for p in self.programa.iterdir()),
                         ["LICENSE", "ambiente", "docs", "instalado.json", "instalador", "limites", "limites.pyw"])
        atalhos = self.atalhos()
        entrada = self.programa / "limites.pyw"
        self.assertEqual(set(atalhos), {"Limites das IAs", "Limites das IAs (demonstração)"})
        alvo, opcoes = atalhos["Limites das IAs"]
        self.assertEqual((alvo, opcoes), (str(self.programa / r"ambiente\Scripts\pythonw.exe"), f'-I -X utf8 "{entrada}"'))
        self.assertTrue(atalhos["Limites das IAs (demonstração)"][1].endswith("--demo"))
        self.assertEqual(registro(autostart.RUN_KEY, autostart.VALUE), f'"{alvo}" {opcoes}')
        self.assertEqual(self.roda(f'"{alvo}" {opcoes} --autoteste')[0], 0)  # sem janela preta, como no atalho

        # a pessoa usa, escolhe um visual e liga os ganchos
        self.grava(r"AppData\Roaming\limites-das-ias\config.json", {"theme": "vinil"})
        self.grava(".claude/settings.json", {"nota": "coração", "hooks": {"Stop": [{"hooks": [MEU]}]}})
        claude_hooks.install()
        self.assertEqual(claude_hooks.status(), "on")

        # versão nova por cima: troca o programa e mantém as escolhas
        (self.programa / r"limites\resto-antigo.py").write_text("", "utf-8")
        self.instala()
        self.assertFalse((self.programa / r"limites\resto-antigo.py").exists())
        self.assertEqual(json.loads((self.escolhas / "config.json").read_text("utf-8")), {"theme": "vinil"})
        self.assertTrue(registro(autostart.RUN_KEY, autostart.VALUE))

        # remoção pela lista Aplicativos instalados, com o comando que fica no registro
        codigo, tela = self.roda(registro(REMOVER, "UninstallString"), "s\nn\n\n")
        self.assertEqual(codigo, 0, tela)
        self.assert_limpo()
        ajustes = json.loads((self.casa / ".claude/settings.json").read_text("utf-8"))
        self.assertEqual(ajustes, {"nota": "coração", "hooks": {"Stop": [{"hooks": [MEU]}]}})
        self.assertTrue((self.escolhas / "config.json").is_file())
        codigo, tela = self.abre("Desinstalar.cmd", "-Silencioso")
        self.assertEqual(codigo, 1)
        self.assertIn("não está instalado", tela)

    def test_2_outra_pasta_e_python_que_sumiu(self):
        self.programa = self.casa / "Meus programas" / "Painel d'Ana"
        self.instala("-Destino", str(self.programa))
        self.instala()  # sem dizer a pasta, atualiza onde já está
        self.assertEqual(registro(REMOVER, "InstallLocation"), str(self.programa))
        self.assertFalse((self.local / "Programs").exists())
        self.grava(r"AppData\Roaming\limites-das-ias\config.json", {"theme": "vinil"})
        claude_hooks.install()
        (self.programa / r"ambiente\pyvenv.cfg").write_text("home = C:\\nao-existe\nversion = 3.13.0\n", "utf-8")
        codigo, tela = self.abre("Desinstalar.cmd", "-Silencioso", "-ApagarDados")
        self.assertEqual(codigo, 1)
        self.assertIn("ganchos do Claude Code", tela)
        self.assertTrue(self.programa.exists())
        claude_hooks.uninstall()
        codigo, tela = self.abre("Desinstalar.cmd", "-Silencioso", "-ApagarDados")
        self.assertEqual(codigo, 0, tela)
        self.assert_limpo()
        self.assertFalse(self.escolhas.exists())

    def test_3_recusas_nao_deixam_nada_para_tras(self):
        def recusa(aviso, *opcoes, respostas="", nada=True):
            codigo, tela = self.abre("Instalar.cmd", *opcoes, respostas=respostas)
            self.assertEqual(codigo, 1, tela)
            self.assertIn(aviso, tela)
            if nada:
                self.assert_limpo()

        recusa("Nada foi alterado", respostas="n\n\n")
        sem_python = ("-Python", str(self.casa / "python.exe"))
        recusa("https://www.python.org/downloads/windows/", *sem_python, "-Silencioso")
        recusa("Sem o Python", *sem_python, respostas="s\nn\n\n")
        alheia = self.grava("Fotos/ferias.txt", "praia").parent
        recusa("não é deste programa", "-Destino", str(alheia), "-Silencioso")
        self.assertEqual([p.name for p in alheia.iterdir()], ["ferias.txt"])

        os.environ["WEBVIEW2_BROWSER_EXECUTABLE_FOLDER"] = str(self.casa / "sem-webview2")
        try:
            recusa("Evergreen Bootstrapper", "-Silencioso", nada=False)
        finally:
            del os.environ["WEBVIEW2_BROWSER_EXECUTABLE_FOLDER"]
        self.assertEqual(self.atalhos(), {})
        self.instala()  # a instalação que parou no meio continua daqui
        self.assertEqual(self.abre("Desinstalar.cmd", "-Silencioso")[0], 0)
        self.assert_limpo()

        solto = self.casa / "dentro do ZIP"
        solto.mkdir()
        for nome in ("Instalar.cmd", "Desinstalar.cmd"):
            shutil.copy(RAIZ / nome, solto)
            codigo, tela = self.abre(nome, pasta=solto, respostas="\n")
            self.assertEqual(codigo, 1)
            self.assertIn("Extraia a pasta inteira do ZIP", tela)

    def test_4_winget_so_depois_do_sim_e_sem_aceitar_termo_por_ninguem(self):
        pedido = self.casa / "pedido.txt"
        comando = (
            f"function winget.exe {{ $args -join ' ' | Set-Content -LiteralPath '{pedido}' }};"
            f"& '{RAIZ / 'instalador/instalar.ps1'}' -Idioma pt -Python C:\\nao-existe\\python.exe; exit $LASTEXITCODE")
        linha = [POWERSHELL, "-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", comando]
        self.assertEqual(self.roda(linha, "s\nn\n\n")[0], 1)
        self.assertFalse(pedido.exists())
        self.assertEqual(self.roda(linha, "s\ns\n\n")[0], 1)
        self.assertEqual(pedido.read_text("utf-8").strip(),
                         "install --exact --source winget --id Python.Python.3.13 --scope user")


if __name__ == "__main__":
    unittest.main()
