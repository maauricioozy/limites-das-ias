"""O que está na pasta: licenças, textos dos dois idiomas, endereços usados e formato dos arquivos do Windows."""

import ast
import hashlib
import re
import sys
import unittest

from apoio import RAIZ

from limites import app, aviso, config_store

CODIGO = [
    p for p in [RAIZ / "limites.pyw", *(RAIZ / "limites").rglob("*"), *(RAIZ / "instalador").rglob("*")]
    if p.suffix in (".py", ".pyw", ".js", ".css", ".html", ".ps1")
]
TEXTOS = {p: p.read_text("utf-8-sig") for p in CODIGO}
PYTHON = {p: texto for p, texto in TEXTOS.items() if p.suffix in (".py", ".pyw")}
# Só abrem no navegador, quando a pessoa clica. O programa não visita nenhum.
ENDERECOS = {
    "claude.ai/settings/usage", "chatgpt.com/#settings/Account", "antigravity.google",
    "code.claude.com/docs/{lang}/setup", "learn.chatgpt.com/docs/codex/cli",
    "developer.microsoft.com/microsoft-edge/webview2", "www.python.org/downloads/windows",
    "github.com/maauricioozy/limites-das-ias", "github.com/maauricioozy/limites-das-ias/issues",
    "github.com/vinzdg/codenotch", "github.com/Im-Midi/codenotch-windows",
}


def modulos(texto):
    """Tudo que um arquivo Python importa, inclusive dentro de funções."""
    for no in ast.walk(ast.parse(texto)):
        if isinstance(no, ast.Import):
            yield from (n.name for n in no.names)
        elif isinstance(no, ast.ImportFrom) and not no.level:
            yield no.module


class Pacote(unittest.TestCase):
    def test_nao_abre_credencial_nem_faz_conexao(self):
        """O saldo vem dos programas oficiais. O painel não pode voltar a ler login nem a usar a rede."""
        rede = {"asyncio", "email", "ftplib", "http", "imaplib", "poplib", "smtplib", "socket", "socketserver", "ssl",
                "urllib", "webbrowser", "wsgiref", "xmlrpc"}
        usados = {nome for texto in PYTHON.values() for nome in modulos(texto)}
        self.assertEqual({nome for nome in usados if nome.split(".")[0] in rede}, set())
        segredos = r"\.credentials|auth\.json|access_?token|refresh_?token|id_token|oauth|bearer|authorization|cookie"
        for arquivo, texto in TEXTOS.items():
            self.assertNotRegex(texto, re.compile(segredos, re.IGNORECASE), arquivo.name)
            self.assertNotRegex(texto, r"(?i)\b(wininet|winhttp|ws2_32|urlmon|crypt32|advapi32|Invoke-WebRequest|curl)\b", arquivo.name)

    def test_marca_dos_ganchos_e_a_mesma_do_desinstalador(self):
        self.assertEqual(aviso.MARK, f"{config_store.APP_ID}:")
        self.assertIn('"${Id}:"', TEXTOS[RAIZ / "instalador/desinstalar.ps1"])

    def test_enderecos_que_podem_ser_abertos(self):
        usados = {
            endereco.rstrip("/.")
            for texto in TEXTOS.values() for endereco in re.findall(r"(?:https?|wss?|ftp)://([\w.#/{}-]+)", texto)
            if endereco != "www.w3.org/2000/svg"  # nome do formato SVG, não é visitado
        }
        self.assertEqual(usados, ENDERECOS)
        paginas = "".join(t for p, t in TEXTOS.items() if p.suffix == ".js")
        self.assertNotRegex(paginas, r"\bfetch\(|XMLHttpRequest|WebSocket|sendBeacon|\beval\(|new Function")

    def test_nada_para_instalar_com_o_pip(self):
        usados = {nome.split(".")[0] for texto in PYTHON.values() for nome in modulos(texto)}
        self.assertEqual(usados - sys.stdlib_module_names, {"limites"})

    def test_nome_do_projeto_original_so_aparece_no_credito(self):
        citam = {p.name: len(re.findall("codenotch", t, re.IGNORECASE)) for p, t in TEXTOS.items()}
        # os dois endereços, os dois botões da aba Sobre e a frase de autoria em cada idioma
        self.assertEqual({nome: n for nome, n in citam.items() if n}, {"app.py": 4, "ajustes.js": 4, "textos.js": 2})
        self.assertFalse([p for p in (RAIZ / "limites").rglob("*") if "codenotch" in p.name.lower()])

    def test_paginas_tem_os_mesmos_textos_nos_dois_idiomas(self):
        texto = TEXTOS[RAIZ / "limites/ui/textos.js"]
        portugues, ingles = texto.split("\n  en:{", 1)
        chaves = [re.findall(r"'([\w.-]+)':", parte) for parte in (portugues, ingles.split("\n};", 1)[0])]
        self.assertGreater(len(chaves[0]), 100)
        self.assertEqual(sorted(chaves[0]), sorted(chaves[1]))
        self.assertEqual(len(chaves[0]), len(set(chaves[0])))
        self.assertNotIn("—", "".join(TEXTOS.values()))

    def test_licencas_acompanham_o_que_veio_de_fora(self):
        licenca = (RAIZ / "LICENSE").read_text("utf-8")
        for dono in ("Maurício Ribeiro", "Im-Midi (NG) and contributors", "Vinz"):
            self.assertRegex(licenca, rf"Copyright \(c\) 2026 {re.escape(dono)}")
        terceiros = (RAIZ / "docs/LICENCAS-DE-TERCEIROS.md").read_text("utf-8")
        for nome in ("Copyright (c) 2026 Vinz", "Copyright (c) 2026 Im-Midi (NG) and contributors",
                     "Copyright (c) 2023 LobeHub", "Copyright (C) Microsoft Corporation"):
            self.assertIn(nome, terceiros)
        dll = RAIZ / "limites/webview2/WebView2Loader.dll"
        self.assertIn(hashlib.sha256(dll.read_bytes()).hexdigest().upper(), terceiros)
        self.assertTrue((dll.parent / "LICENSE.txt").is_file())

    def test_versao_e_a_mesma_em_todo_lugar(self):
        novidades = (RAIZ / "CHANGELOG.md").read_text("utf-8")
        self.assertEqual(re.search(r"^## (\d+\.\d+\.\d+)", novidades, re.MULTILINE)[1], config_store.APP_VERSION)
        self.assertEqual(app.LINKS["projeto"], "https://github.com/maauricioozy/limites-das-ias")

    def test_scripts_do_windows_abrem_com_acento_certo(self):
        for arquivo in RAIZ.glob("instalador/*.ps1"):
            bruto = arquivo.read_bytes()
            self.assertTrue(bruto.startswith(b"\xef\xbb\xbf"), arquivo.name)  # sem isso o PowerShell 5 erra os acentos
        for nome in ("Instalar.cmd", "Desinstalar.cmd"):
            bruto = (RAIZ / nome).read_bytes()
            self.assertTrue(bruto.isascii(), nome)
            self.assertEqual(bruto.count(b"\n"), bruto.count(b"\r\n"), nome)  # com fim de linha do Linux o cmd se perde


if __name__ == "__main__":
    unittest.main()
