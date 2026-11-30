@echo off
chcp 65001 >nul
echo ==========================================
echo   ESP32 Highway Racer - Local Server
echo ==========================================
cd /d "%~dp0game"

where python >nul 2>&1
if %errorlevel%==0 (
    echo Dang khoi dong may chu tai http://localhost:8000 ...
    start "" "http://localhost:8000"
    python -m http.server 8000
    goto :eof
)

where py >nul 2>&1
if %errorlevel%==0 (
    echo Dang khoi dong may chu tai http://localhost:8000 ...
    start "" "http://localhost:8000"
    py -m http.server 8000
    goto :eof
)

echo Khong tim thay Python. Dang mo truc tiep index.html...
echo (Luu y: Web Serial API hoat dong tot nhat khi mo qua localhost tren Chrome/Edge)
start "" "index.html"
pause
