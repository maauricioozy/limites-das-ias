<#
Instala o painel para o usuário atual do Windows, sem administrador.

    Instalar.cmd                      pergunta o que precisa na tela
    Instalar.cmd -Silencioso          não pergunta, não instala Python nem WebView2 e não abre o painel no fim
    Instalar.cmd -Destino D:\Painel   escolhe a pasta
    Instalar.cmd -Python C:\...\python.exe
#>
param(
    [string]$Destino = '',
    [string]$Python = '',
    [switch]$ComOWindows,
    [switch]$Silencioso,
    [ValidateSet('auto', 'pt', 'en')][string]$Idioma = 'auto'
)
. (Join-Path $PSScriptRoot 'comum.ps1')

$Origem = Split-Path -Parent $PSScriptRoot
$Itens = 'limites', 'instalador\comum.ps1', 'instalador\desinstalar.ps1', 'docs\LICENCAS-DE-TERCEIROS.md', 'limites.pyw', 'LICENSE'

function Get-PythonInfo([string]$exe) {
    # O python.exe de WindowsApps é um atalho da loja: abre a Microsoft Store quando não há Python.
    if ($exe -like '*\WindowsApps\*' -or -not (Test-Path -LiteralPath $exe -PathType Leaf)) { return }
    $ErrorActionPreference = 'Continue'
    $teste = "import ctypes,venv,winreg,sys,sysconfig;print('%d.%d.%d'%sys.version_info[:3],sysconfig.get_platform(),sys.prefix==sys.base_prefix)"
    try { $saida = & $exe -I -c $teste 2>$null } catch { return }
    if ($LASTEXITCODE -ne 0 -or "$saida" -notmatch '^(\d+\.\d+\.\d+) win-amd64 True$') { return }
    $versao = [version]$Matches[1]
    if ($versao -lt [version]'3.11' -or -not (Test-Path -LiteralPath (Join-Path (Split-Path $exe) 'pythonw.exe'))) { return }
    # Com o Controle Inteligente de Aplicativos ligado, o Windows só abre com certeza o Python assinado.
    $assinado = (Get-AuthenticodeSignature -LiteralPath $exe).Status -eq 'Valid'
    [pscustomobject]@{ Exe = $exe; Versao = $versao; Assinado = $assinado }
}

function Find-Python {
    if ($Python) { return Get-PythonInfo $Python }
    $lista = @()
    foreach ($raiz in 'HKCU:\Software\Python\PythonCore', 'HKLM:\Software\Python\PythonCore') {
        foreach ($chave in @(Get-ChildItem $raiz -ErrorAction SilentlyContinue)) {
            $lista += (Get-ItemProperty (Join-Path $chave.PSPath 'InstallPath') -ErrorAction SilentlyContinue).ExecutablePath
        }
    }
    foreach ($modelo in "$env:LOCALAPPDATA\Programs\Python\Python3*", "$env:LOCALAPPDATA\Python\pythoncore-3*", "$env:ProgramFiles\Python3*") {
        $lista += Get-ChildItem $modelo -Directory -ErrorAction SilentlyContinue | ForEach-Object { Join-Path $_.FullName 'python.exe' }
    }
    $lista += Get-Command python.exe -All -ErrorAction SilentlyContinue | ForEach-Object { $_.Source }
    $lista | Where-Object { $_ } | Sort-Object -Unique | ForEach-Object { Get-PythonInfo $_ } |
        Sort-Object Assinado, Versao -Descending | Select-Object -First 1
}

function Install-ComWinget([string]$pergunta, [string[]]$pacote) {
    if ($Silencioso -or -not (Get-Command winget.exe -ErrorAction SilentlyContinue)) { return $false }
    if (-not (Read-Resposta $pergunta $false)) { return $false }
    # Sem aceitar nada em nome da pessoa: se o winget tiver um termo para mostrar, ele mesmo pergunta.
    & winget.exe install --exact --source winget --id @pacote | Out-Host
    return $true
}

function New-Atalho([string]$arquivo, [string]$descricao, [string]$extra) {
    $atalho = (New-Object -ComObject WScript.Shell).CreateShortcut((Join-Path $MenuIniciar $arquivo))
    $atalho.TargetPath = Join-Path $Destino 'ambiente\Scripts\pythonw.exe'
    $atalho.Arguments = ('-I -X utf8 "{0}" {1}' -f (Join-Path $Destino 'limites.pyw'), $extra).Trim()
    $atalho.WorkingDirectory = $Destino
    $atalho.IconLocation = Join-Path $Destino 'limites\assets\icone.ico'
    $atalho.Description = $descricao
    $atalho.Save()
}

function Write-Passo([int]$n) { Write-Host ("[{0}/5] {1}... " -f $n, (T "passo$n")) -NoNewline }

function Install-Tudo {
    $script:Destino = Get-Destino $Destino
    $versao = [regex]::Match((Get-Content -Raw -LiteralPath (Join-Path $Origem 'limites\__init__.py')), '__version__ = "([^"]+)"').Groups[1].Value
    $existe = Test-Instalacao $Destino
    if (-not $existe -and (Test-Path -LiteralPath $Destino) -and (Get-ChildItem -LiteralPath $Destino -Force | Select-Object -First 1)) {
        throw [Aviso](T 'pastaAlheia' $Destino)
    }

    Write-Host "$Nome $versao" -ForegroundColor Cyan
    Write-Host $(if ($existe) { T 'trocar' } else { T 'plano' })
    Write-Host (T 'plano1' $Destino)
    Write-Host (T 'plano2')
    Write-Host (T 'plano3')
    Write-Host ''
    if (-not $Silencioso -and -not (Read-Resposta (T 'continuar') $true)) { throw [Aviso](T 'cancelado') }

    Write-Passo 1
    $py = Find-Python
    if (-not $py) {
        Write-Host (T 'semPython') -ForegroundColor Yellow
        Write-Host (T 'pedePython')
        if (Install-ComWinget (T 'instalarPy') 'Python.Python.3.13', '--scope', 'user') { $py = Find-Python }
        if (-not $py) { throw [Aviso](T 'pythonNaMao') }
        Write-Passo 1
    }
    Write-Host "$($py.Versao) ($($py.Exe))"

    Write-Passo 2
    if ((Invoke-Painel $py.Exe $Origem '--fechar').Codigo -ne 0) { throw [Aviso](T 'naoFechou') }
    # A marca vem antes da cópia: uma instalação interrompida pode ser refeita por cima.
    foreach ($item in 'limites', 'instalador', 'docs') {
        Remove-Pasta (Join-Path $Destino $item)
        New-Item -ItemType Directory -Force (Join-Path $Destino $item) | Out-Null
    }
    @{ versao = $versao; python = $py.Exe } | ConvertTo-Json | Set-Content -LiteralPath (Join-Path $Destino $Marca) -Encoding UTF8
    foreach ($item in $Itens) {
        Copy-Item -LiteralPath (Join-Path $Origem $item) -Destination (Split-Path (Join-Path $Destino $item)) -Recurse -Force
    }
    Write-Host (T 'feito')

    Write-Passo 3
    $ambiente = Join-Path $Destino 'ambiente'
    Remove-Pasta $ambiente
    & $py.Exe -I -m venv --without-pip $ambiente
    if ($LASTEXITCODE -ne 0) { throw "venv ($LASTEXITCODE)" }
    $python = Join-Path $ambiente 'Scripts\python.exe'
    Write-Host (T 'feito')

    Write-Passo 4
    $conferencia = Invoke-Painel $python $Destino '--autoteste'
    if ($conferencia.Codigo -eq 3) {
        Write-Host (T 'semWebView') -ForegroundColor Yellow
        Write-Host (T 'pedeWebView')
        if (-not (Install-ComWinget (T 'instalarWv') 'Microsoft.EdgeWebView2Runtime')) { throw [Aviso](T 'webviewNaMao') }
        Write-Passo 4
        $conferencia = Invoke-Painel $python $Destino '--autoteste'
        if ($conferencia.Codigo -eq 3) { throw [Aviso](T 'webviewNaMao') }
    }
    if ($conferencia.Codigo -ne 0) {
        Write-Host ''
        Write-Host $conferencia.Texto
        throw [Aviso](T 'naoAbriu')
    }
    Write-Host (T 'feito')

    Write-Passo 5
    Get-Atalho $Destino | Remove-Item
    New-Atalho "$Nome.lnk" (T 'atalho') ''
    New-Atalho "$Nome ($(T 'demo')).lnk" (T 'atalhoDemo') '--demo'
    $remover = '"{0}\powershell.exe" -NoProfile -ExecutionPolicy Bypass -File "{1}"' -f $PSHOME, (Join-Path $Destino 'instalador\desinstalar.ps1')
    New-Item -Path $ChaveRemover -Force | Out-Null
    $valores = @{
        DisplayName = $Nome; DisplayVersion = $versao; Publisher = 'Maurício Ribeiro'; InstallLocation = $Destino
        DisplayIcon = Join-Path $Destino 'limites\assets\icone.ico'; URLInfoAbout = 'https://github.com/maauricioozy/limites-das-ias'
        UninstallString = $remover; QuietUninstallString = "$remover -Silencioso"
    }
    foreach ($v in $valores.GetEnumerator()) { New-ItemProperty -Path $ChaveRemover -Name $v.Key -Value $v.Value -Force | Out-Null }
    $tamanho = (Get-ChildItem -LiteralPath $Destino -Recurse -File | Measure-Object Length -Sum).Sum / 1KB
    foreach ($v in @{ NoModify = 1; NoRepair = 1; EstimatedSize = [int]$tamanho }.GetEnumerator()) {
        New-ItemProperty -Path $ChaveRemover -Name $v.Key -Value $v.Value -PropertyType DWord -Force | Out-Null
    }
    Write-Host (T 'feito')
    Write-Host ''

    $jaAbre = (Get-ItemProperty $ChaveIniciar -ErrorAction SilentlyContinue).$ValorIniciar
    if ($jaAbre -or $ComOWindows -or (-not $Silencioso -and (Read-Resposta (T 'comWindows') $false))) {
        $r = Invoke-Painel $python $Destino '--com-o-windows', 'sim'
        if ($r.Codigo -ne 0) { throw $r.Texto }
    }
    Write-Host (T 'fim' $Nome) -ForegroundColor Green
    if (-not $Silencioso -and (Read-Resposta (T 'abrir') $true)) {
        Start-Process (Join-Path $ambiente 'Scripts\pythonw.exe') ('-I -X utf8 "{0}"' -f (Join-Path $Destino 'limites.pyw'))
    }
}

try {
    Install-Tudo
    exit 0
} catch {
    $previsto = $_.Exception -is [Aviso]
    Write-Host ''
    Write-Host $(if ($previsto) { $_.Exception.Message } else { T 'erro' $_ }) -ForegroundColor Yellow
    if (-not $Silencioso) { Read-Host (T 'enter') | Out-Null }
    exit 1
}
