@echo off
chcp 65001 >nul
echo ====================================================
echo   ESP32 Highway Racer 3D (WebGL PBR Edition)
echo ====================================================
cd /d "%~dp0game-3d"

where python >nul 2>&1
if %errorlevel%==0 (
    echo Dang khoi dong may chu 3D tai http://localhost:8080 ...
    start "" "http://localhost:8080"
    python server.py
    goto :eof
)

where py >nul 2>&1
if %errorlevel%==0 (
    echo Dang khoi dong may chu 3D tai http://localhost:8080 ...
    start "" "http://localhost:8080"
    py server.py
    goto :eof
)

echo Khong tim thay Python. Dang mo truc tiep game-3d\index.html...
echo (Luu y: Web Serial API hoat dong tot nhat khi mo qua localhost tren Chrome/Edge)
start "" "index.html"
pause
