@echo off
REM Blockchain eGov - Simple Startup Script
REM This script uses the local Node.js installation in the project directory

setlocal enabledelayedexpansion

REM Get the directory where this batch file is located
set "SCRIPT_DIR=%~dp0"
cd /d "%SCRIPT_DIR%"

echo.
echo ========================================
echo 🚀 Blockchain eGov Application Launcher
echo ========================================
echo.

REM Check if local node folder exists
if not exist "node" (
    echo ❌ Error: Node folder not found
    echo.
    echo Please make sure the 'node' folder exists in this directory:
    echo %SCRIPT_DIR%
    echo.
    pause
    exit /b 1
)

REM Set PATH to include local node directory
set "NODE_PATH=%SCRIPT_DIR%node"
set "PATH=%NODE_PATH%;%PATH%"

REM Verify node and npm are available
echo Checking Node.js installation...
"%NODE_PATH%\node.exe" --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Error: node.exe not found in node folder
    pause
    exit /b 1
)
echo ✅ Node.js found

REM Check if node_modules exists
if not exist "node_modules" (
    echo.
    echo 📦 Installing dependencies...
    echo    This may take a minute...
    echo.
    call "%NODE_PATH%\npm.cmd" install
    if errorlevel 1 (
        echo.
        echo ❌ Failed to install dependencies
        pause
        exit /b 1
    )
    echo.
    echo ✅ Dependencies installed!
    echo.
) else (
    echo ✅ Dependencies already installed
    echo.
)

REM Start the dev server
echo 🚀 Starting development server...
echo    Compiling project...
echo.
echo ========================================
echo ✅ Application is ready!
echo 📧 Frontend: http://localhost:5173
echo 🔧 Backend:  http://localhost:4000
echo ========================================
echo.
echo Press Ctrl+C to stop
echo.

REM Run dev server with explicit npm path
call "%NODE_PATH%\npm.cmd" run dev

pause
