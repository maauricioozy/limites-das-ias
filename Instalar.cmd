@echo off
setlocal
rem Instala o painel para este usuario do Windows, sem administrador. O trabalho esta em instalador\instalar.ps1.
chcp 65001 >nul
title Limites das IAs
if not exist "%~dp0instalador\instalar.ps1" (
    echo Extraia a pasta inteira do ZIP antes de abrir este arquivo.
    echo Extract the whole folder from the ZIP before opening this file.
    pause
    exit /b 1
)
rem Aberto de dentro do PowerShell 7, ele herdaria os modulos errados.
set "PSModulePath="
"%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -ExecutionPolicy Bypass -File "%~dp0instalador\instalar.ps1" %*
exit /b %errorlevel%
