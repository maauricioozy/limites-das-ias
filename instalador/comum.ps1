# Peças usadas para instalar e para remover. Funciona no PowerShell 5.1, que já vem no Windows.
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
try { [Console]::OutputEncoding = [Text.Encoding]::UTF8 } catch { }

$Id = 'limites-das-ias'
$Nome = 'Limites das IAs'
$PastaPadrao = Join-Path $env:LOCALAPPDATA "Programs\$Id"
$Marca = 'instalado.json'  # só mexemos em uma pasta que tenha este arquivo
$MenuIniciar = [Environment]::GetFolderPath('Programs', 'Create')
$ChaveRemover = "HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall\$Id"
$ChaveIniciar = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run'
$ValorIniciar = 'LimitesDasIAs'

$Textos = @{
    pt = @{
        plano        = 'Vou instalar só para o seu usuário do Windows, sem administrador:'
        trocar       = 'O painel já está instalado. Vou trocar pela versão nova e manter as suas escolhas:'
        plano1       = '  - o programa, em {0}'
        plano2       = '  - dois atalhos no Menu Iniciar: o painel e a demonstração'
        plano3       = '  - o nome na lista Aplicativos instalados, para você remover quando quiser'
        continuar    = 'Continuar?'
        passo1       = 'Procurando o Python'
        passo2       = 'Copiando o programa'
        passo3       = 'Preparando o Python só do painel'
        passo4       = 'Conferindo se ele abre (alguns segundos)'
        passo5       = 'Criando os atalhos'
        feito        = 'pronto'
        semPython    = 'não encontrei'
        pedePython   = "O painel é escrito em Python, e este computador não tem um Python 3.11 ou mais novo, de 64 bits.`nPosso instalar o Python 3.13 agora. O winget, da Microsoft, baixa de python.org e instala só para o seu usuário."
        instalarPy   = 'Instalar o Python 3.13?'
        pythonNaMao  = "Sem o Python não dá para continuar.`nBaixe em https://www.python.org/downloads/windows/ (Windows installer, 64-bit), instale e abra o Instalar.cmd de novo."
        semWebView   = 'falta o WebView2'
        pedeWebView  = "O painel desenha a tela com o Microsoft Edge WebView2, que já vem no Windows 11 e não está neste computador.`nPosso instalar agora pelo winget, da Microsoft. O Windows pode pedir uma confirmação."
        instalarWv   = 'Instalar o WebView2?'
        webviewNaMao = "Sem o WebView2 o painel não abre.`nBaixe o Evergreen Bootstrapper em https://developer.microsoft.com/microsoft-edge/webview2, instale e abra o Instalar.cmd de novo."
        naoAbriu     = "O painel foi copiado, mas não abriu na conferência. O registro dela está acima.`nVocê pode relatar em https://github.com/maauricioozy/limites-das-ias/issues"
        naoFechou    = 'O painel está aberto e não fechou. Feche pelo ícone perto do relógio e tente de novo.'
        pastaAlheia  = 'A pasta {0} já existe e não é deste programa. Escolha outra com -Destino.'
        pastaPresa   = 'Um arquivo de {0} está em uso. Reinicie o computador e tente de novo.'
        comWindows   = 'Abrir o painel junto com o Windows?'
        abrir        = 'Abrir o painel agora?'
        fim          = 'Instalado. O painel está no Menu Iniciar com o nome "{0}".'
        cancelado    = 'Nada foi alterado.'
        atalho       = 'Quanto ainda resta no Claude, no Codex e no Antigravity'
        demo         = 'demonstração'
        atalhoDemo   = 'O painel com números inventados, sem ler conta nenhuma'
        erro         = 'Não deu certo: {0}'
        enter        = 'Aperte Enter para fechar'
        opcoes       = '[S/n]'
        opcoesNao    = '[s/N]'
        remover      = 'Vou remover o painel deste usuário do Windows:'
        remover1     = '  - o programa, em {0}'
        remover2     = '  - os atalhos, a abertura com o Windows e o nome em Aplicativos instalados'
        remover3     = '  - os ganchos que ele tiver colocado no Claude Code'
        removeDados  = 'Apagar também as suas escolhas (visual, tamanho e posição)?'
        semInstalar  = 'O painel não está instalado neste usuário do Windows.'
        ganchosFicam = "Não consegui tirar os ganchos do Claude Code, e por isso parei antes de apagar o programa.`nAbra o arquivo settings.json do Claude Code, apague os ganchos que têm limites-das-ias: e rode de novo com -IgnorarGanchos."
        removido     = 'Removido.'
        dadosFicam   = 'As suas escolhas continuam em {0}'
    }
    en = @{
        plano        = 'This will be installed for your Windows user only, without administrator rights:'
        trocar       = 'The panel is already installed. It will be replaced by the new version, keeping your choices:'
        plano1       = '  - the program, in {0}'
        plano2       = '  - two Start Menu shortcuts: the panel and the demo'
        plano3       = '  - its name in the Installed apps list, so you can remove it whenever you want'
        continuar    = 'Continue?'
        passo1       = 'Looking for Python'
        passo2       = 'Copying the program'
        passo3       = 'Preparing a Python environment just for the panel'
        passo4       = 'Checking that it opens (a few seconds)'
        passo5       = 'Creating the shortcuts'
        feito        = 'done'
        semPython    = 'not found'
        pedePython   = "The panel is written in Python, and this computer has no 64-bit Python 3.11 or newer.`nPython 3.13 can be installed now. Microsoft's winget downloads it from python.org and installs it for your user only."
        instalarPy   = 'Install Python 3.13?'
        pythonNaMao  = "The panel cannot run without Python.`nDownload it from https://www.python.org/downloads/windows/ (Windows installer, 64-bit), install it and open Instalar.cmd again."
        semWebView   = 'WebView2 is missing'
        pedeWebView  = "The panel draws its screen with Microsoft Edge WebView2, which comes with Windows 11 and is not on this computer.`nIt can be installed now with Microsoft's winget. Windows may ask you to confirm."
        instalarWv   = 'Install WebView2?'
        webviewNaMao = "The panel does not open without WebView2.`nDownload the Evergreen Bootstrapper from https://developer.microsoft.com/microsoft-edge/webview2, install it and open Instalar.cmd again."
        naoAbriu     = "The panel was copied, but it did not open during the check. The log is above.`nYou can report it at https://github.com/maauricioozy/limites-das-ias/issues"
        naoFechou    = 'The panel is open and did not close. Quit it from the icon near the clock and try again.'
        pastaAlheia  = 'The folder {0} already exists and does not belong to this program. Choose another one with -Destino.'
        pastaPresa   = 'A file in {0} is in use. Restart the computer and try again.'
        comWindows   = 'Open the panel when Windows starts?'
        abrir        = 'Open the panel now?'
        fim          = 'Installed. The panel is in the Start Menu as "{0}".'
        cancelado    = 'Nothing was changed.'
        atalho       = 'How much is left on Claude, Codex and Antigravity'
        demo         = 'demo'
        atalhoDemo   = 'The panel with made-up numbers, without reading any account'
        erro         = 'It did not work: {0}'
        enter        = 'Press Enter to close'
        opcoes       = '[Y/n]'
        opcoesNao    = '[y/N]'
        remover      = 'The panel will be removed from this Windows user:'
        remover1     = '  - the program, in {0}'
        remover2     = '  - the shortcuts, the start with Windows and its name in Installed apps'
        remover3     = '  - any hooks it added to Claude Code'
        removeDados  = 'Also delete your choices (look, size and position)?'
        semInstalar  = 'The panel is not installed for this Windows user.'
        ganchosFicam = "The Claude Code hooks could not be removed, so nothing was deleted.`nOpen Claude Code's settings.json, delete the hooks that have limites-das-ias: and run this again with -IgnorarGanchos."
        removido     = 'Removed.'
        dadosFicam   = 'Your choices are still in {0}'
    }
}
if (-not $Idioma -or $Idioma -eq 'auto') {
    $Idioma = if ((Get-UICulture).TwoLetterISOLanguageName -eq 'pt') { 'pt' } else { 'en' }
}

function T([string]$chave, $valor) { $Textos[$Idioma][$chave] -f $valor }

# Falha prevista, com um texto que a pessoa entende. O resto aparece como erro.
class Aviso : Exception { Aviso([string]$texto) : base($texto) { } }

function Read-Resposta([string]$pergunta, [bool]$padrao) {
    $opcoes = if ($padrao) { T 'opcoes' } else { T 'opcoesNao' }
    $resposta = (Read-Host "$pergunta $opcoes").Trim()
    if (-not $resposta) { return $padrao }
    return $resposta -match '^[sy]'
}

function Get-Destino([string]$pedido) {
    # Sem um pedido, vale a pasta onde ele já está instalado.
    $atual = (Get-ItemProperty $ChaveRemover -ErrorAction SilentlyContinue).InstallLocation
    $pasta = if ($pedido) { $pedido } elseif ($atual) { $atual } else { $PastaPadrao }
    return [IO.Path]::GetFullPath($pasta)
}

function Test-Instalacao([string]$pasta) { Test-Path -LiteralPath (Join-Path $pasta $Marca) }

function Remove-Pasta([string]$pasta) {
    # O WebView2 e o antivírus podem segurar um arquivo por alguns segundos.
    foreach ($tentativa in 1..30) {
        if (-not (Test-Path -LiteralPath $pasta)) { return }
        try { Remove-Item -LiteralPath $pasta -Recurse -Force } catch { Start-Sleep -Milliseconds 500 }
    }
    if (Test-Path -LiteralPath $pasta) { throw [Aviso](T 'pastaPresa' $pasta) }
}

function Invoke-Painel([string]$python, [string]$pasta, [string[]]$opcoes) {
    $ErrorActionPreference = 'Continue'  # texto na saída de erro não é motivo para parar aqui
    try { $linhas = & $python -I -B -X utf8 (Join-Path $pasta 'limites.pyw') @opcoes 2>&1 } catch { return @{ Codigo = 1; Texto = "$_" } }
    return @{ Codigo = $LASTEXITCODE; Texto = ($linhas | Out-String).Trim() }
}

# Os atalhos deste painel são os que apontam para a pasta dele.
function Get-Atalho([string]$pasta) {
    $shell = New-Object -ComObject WScript.Shell
    Get-ChildItem -LiteralPath $MenuIniciar -Filter "$Nome*.lnk" -ErrorAction SilentlyContinue |
        Where-Object { $shell.CreateShortcut($_.FullName).TargetPath -like "$([WildcardPattern]::Escape($pasta))\*" }
}
