@echo off
chcp 65001 >nul 2>&1
title HackSim - Starting...

echo.
echo  ██╗  ██╗ █████╗  ██████╗██╗  ██╗███████╗██╗███╗   ███╗
echo  ██║  ██║██╔══██╗██╔════╝██║ ██╔╝██╔════╝██║████╗ ████║
echo  ███████║███████║██║     █████╔╝ ███████╗██║██╔████╔██║
echo  ██╔══██║██╔══██║██║     ██╔═██╗ ╚════██║██║██║╚██╔╝██║
echo  ██║  ██║██║  ██║╚██████╗██║  ██╗███████║██║██║ ╚═╝ ██║
echo  ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝╚══════╝╚═╝╚═╝     ╚═╝
echo.

cd /d "%~dp0"

:: Check Node.js
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js not found. Please install Node.js first.
    pause
    exit /b 1
)

echo [INFO] Node.js version:
node -v
echo.

:: Install dependencies if needed
if not exist "node_modules" (
    echo [INFO] Installing dependencies...
    call npm install
    echo.
)

:: Start dev server
echo [INFO] Starting dev server on http://localhost:3000
echo [INFO] Press Ctrl+C to stop.
echo.

:: Open browser after a short delay
start "" /min cmd /c "timeout /t 3 /nobreak >nul && start http://localhost:3000"

:: Run dev server
call npm run dev
