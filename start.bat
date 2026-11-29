@echo off
setlocal
cd /d "%~dp0"
title portfolio

where npm >nul 2>nul || (echo Node.js was not found. Install it from https://nodejs.org & goto :fail)
if not exist "node_modules" (
    echo First start: installing packages...
    call npm install || goto :fail
)

start "" /b powershell -NoProfile -Command "Start-Sleep 5; Start-Process 'http://localhost:3000'"
echo.
echo Site: http://localhost:3000
echo Close this window to stop it.
echo.
call npm run dev
goto :eof

:fail
echo.
echo Something went wrong, see the messages above.
pause
