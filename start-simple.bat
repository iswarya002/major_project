@echo off
REM Blockchain eGov Application Launcher - Windows Batch Script
setlocal enabledelayedexpansion

echo.
echo ========================================
echo 🚀 Blockchain eGov Application Launcher
echo ========================================
echo.

REM Get the directory of this script
set "DIR=%~dp0"
cd /d "%DIR%"

REM Check if node_modules exists
if not exist "node_modules\" (
    echo 📦 Installing dependencies...
    echo    This may take a minute...
    echo.
    call npm install
    if errorlevel 1 (
        echo.
        echo ❌ Failed to install dependencies
        echo    Make sure Node.js and npm are installed
        pause
        exit /b 1
    )
    echo.
    echo ✅ Dependencies installed successfully!
    echo.
) else (
    echo ✅ Dependencies already installed
    echo.
)

echo 🚀 Starting Vite development server...
echo    Compiling project...
echo.

REM Start the dev server
call npm run dev

REM If npm run dev fails
if errorlevel 1 (
    echo.
    echo ❌ Failed to start development server
    echo    Check the error messages above
    pause
    exit /b 1
)

pause
