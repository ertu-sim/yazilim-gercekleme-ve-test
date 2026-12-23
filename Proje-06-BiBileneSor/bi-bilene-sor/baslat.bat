@echo off
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File sunucu.ps1
pause
