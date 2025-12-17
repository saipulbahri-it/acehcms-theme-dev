@echo off
REM AcehCMS Theme Development - Quick Start Script for Windows

echo =================================================
echo 🚀 AcehCMS Theme Development - Quick Start
echo =================================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js belum terinstal!
    echo    Silakan install Node.js dari https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js version:
node --version
echo ✅ NPM version:
npm --version
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo 📦 Installing dependencies...
    call npm install
    echo.
)

REM Ask user which mode to run
echo Pilih mode:
echo 1^) Production ^(npm start^)
echo 2^) Development dengan auto-reload ^(npm run dev^)
echo.
set /p choice="Masukkan pilihan (1 atau 2): "

if "%choice%"=="1" (
    echo.
    echo 🚀 Menjalankan server dalam mode production...
    echo.
    call npm start
) else if "%choice%"=="2" (
    echo.
    echo 🔧 Menjalankan server dalam mode development...
    echo.
    call npm run dev
) else (
    echo.
    echo ❌ Pilihan tidak valid. Menjalankan mode production...
    echo.
    call npm start
)

pause
