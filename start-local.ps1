# Blockchain eGov - PowerShell Startup Script (Local Node)
# This script uses the local Node.js installation in the project directory

Write-Host ""
Write-Host "========================================"
Write-Host "🚀 Blockchain eGov Application Launcher"
Write-Host "========================================"
Write-Host ""

# Get the directory where this script is located
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $scriptDir

# Check if local node folder exists
if (!(Test-Path "node" -PathType Container)) {
    Write-Host "❌ Error: Node folder not found"
    Write-Host ""
    Write-Host "Please make sure the 'node' folder exists in this directory:"
    Write-Host $scriptDir
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}

# Set PATH to include local node directory
$nodePath = Join-Path $scriptDir "node"
$env:PATH = "$nodePath;$env:PATH"

# Verify node and npm are available
Write-Host "Checking Node.js installation..."
$nodeExe = Join-Path $nodePath "node.exe"

if (!(Test-Path $nodeExe)) {
    Write-Host "❌ Error: node.exe not found in $nodePath"
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "✅ Node.js found"
Write-Host ""

# Check if node_modules exists
if (!(Test-Path "node_modules" -PathType Container)) {
    Write-Host "📦 Installing dependencies..."
    Write-Host "   This may take a minute..."
    Write-Host ""
    
    & npm install
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host ""
        Write-Host "❌ Failed to install dependencies"
        Read-Host "Press Enter to exit"
        exit 1
    }
    
    Write-Host ""
    Write-Host "✅ Dependencies installed!"
    Write-Host ""
} else {
    Write-Host "✅ Dependencies already installed"
    Write-Host ""
}

# Start the dev server
Write-Host "🚀 Starting development server..."
Write-Host "   Compiling project..."
Write-Host ""
Write-Host "========================================"
Write-Host "✅ Application is ready!"
Write-Host "📧 Frontend: http://localhost:5173"
Write-Host "🔧 Backend:  http://localhost:4000"
Write-Host "========================================"
Write-Host ""
Write-Host "Press Ctrl+C to stop"
Write-Host ""

# Run dev server
npm run dev

Read-Host "Press Enter to exit"
