<#
Remove o painel deste usuário do Windows e desfaz tudo que ele alterou fora da própria pasta.

    Desinstalar.cmd                   pergunta antes
    Desinstalar.cmd -Silencioso       não pergunta e guarda as escolhas (some com -ApagarDados também)
#>
param(
    [string]$Destino = '',
    [switch]$ApagarDados,
    [switch]$IgnorarGanchos,
    [switch]$Silencioso,
    [ValidateSet('auto', 'pt', 'en')][string]$Idioma = 'auto'
)
. (Join-Path $PSScriptRoot 'comum.ps1')

function Uninstall-Tudo {
    $Destino = Get-Destino $Destino
    if (-not (Test-Instalacao $Destino)) { throw [Aviso](T 'semInstalar') }
    $dados = Join-Path $env:APPDATA $Id

    Write-Host $Nome -ForegroundColor Cyan
    Write-Host (T 'remover')
    Write-Host (T 'remover1' $Destino)
    Write-Host (T 'remover2')
    Write-Host (T 'remover3')
    Write-Host ''
    if (-not $Silencioso) {
        if (-not (Read-Resposta (T 'continuar') $true)) { throw [Aviso](T 'cancelado') }
        if (Test-Path -LiteralPath $dados) { $ApagarDados = Read-Resposta (T 'removeDados') $false }
    }

    $python = Join-Path $Destino 'ambiente\Scripts\python.exe'
    if ((Invoke-Painel $python $Destino '--versao').Codigo -eq 0) {
        if ((Invoke-Painel $python $Destino '--fechar').Codigo -ne 0) { throw [Aviso](T 'naoFechou') }
        if (-not $IgnorarGanchos) {
            $ganchos = Invoke-Painel $python $Destino '--remover-ganchos'
            Write-Host $ganchos.Texto
            if ($ganchos.Codigo -ne 0) { throw [Aviso](T 'ganchosFicam') }
        }
    } elseif (-not $IgnorarGanchos) {
        # O Python usado na instalação saiu do computador: o painel não roda mais, mas os ganchos podem ter ficado.
        $claude = if ($env:CLAUDE_CONFIG_DIR) { $env:CLAUDE_CONFIG_DIR } else { Join-Path $env:USERPROFILE '.claude' }
        $ajustes = Join-Path $claude 'settings.json'
        if ((Test-Path -LiteralPath $ajustes) -and (Select-String -LiteralPath $ajustes -SimpleMatch "${Id}:" -Quiet)) {
            throw [Aviso](T 'ganchosFicam')
        }
    }
    Get-Atalho $Destino | Remove-Item
    Remove-ItemProperty -Path $ChaveIniciar -Name $ValorIniciar -ErrorAction SilentlyContinue
    Set-Location ([IO.Path]::GetTempPath())
    Remove-Pasta $Destino
    Remove-Pasta (Join-Path $env:LOCALAPPDATA $Id)  # o que o WebView2 guardou
    if ($ApagarDados) { Remove-Pasta $dados }
    Remove-Item -Path $ChaveRemover -Recurse -ErrorAction SilentlyContinue

    Write-Host ''
    Write-Host (T 'removido') -ForegroundColor Green
    if (Test-Path -LiteralPath $dados) { Write-Host (T 'dadosFicam' $dados) }
}

try {
    Uninstall-Tudo
    $codigo = 0
} catch {
    Write-Host ''
    Write-Host $(if ($_.Exception -is [Aviso]) { $_.Exception.Message } else { T 'erro' $_ }) -ForegroundColor Yellow
    $codigo = 1
}
if (-not $Silencioso) { Read-Host (T 'enter') | Out-Null }
exit $codigo
