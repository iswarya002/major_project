# 🚨 Node.js Not Found - Solution

## The Problem

You're getting this error:
```
node : The term 'node' is not recognized
```

This means Node.js is not installed or not in your system PATH.

---

## ✅ Solution

### **Option 1: Install Node.js (Recommended)**

Download and install from: **https://nodejs.org/**

1. Visit https://nodejs.org/
2. Download the **LTS (Latest Stable)** version
3. Run the installer
4. Follow the installation steps
5. **Restart PowerShell**
6. Now run:
   ```powershell
   node run.js
   ```

---

### **Option 2: Use npm directly (If Already Installed)**

If you have npm but not node in PATH, try:

```powershell
npm run dev
```

This might work if npm is in your PATH.

---

### **Option 3: Use Batch File with Full Path**

Create a file called `run-here.bat` with:

```batch
@echo off
REM Try to find npm
where npm >nul 2>&1
if errorlevel 1 (
    echo npm not found in PATH
    pause
    exit /b 1
)

echo Installing dependencies...
call npm install

echo Starting application...
call npm run dev

pause
```

Then double-click `run-here.bat`

---

## 🔍 Check Your Installation

Open PowerShell and run:

```powershell
# Check if Node.js is installed
node --version

# Check if npm is installed
npm --version
```

If these show version numbers, Node.js is properly installed!

---

## 📋 What You Need

1. **Node.js** - JavaScript runtime
2. **npm** - Package manager (comes with Node.js)

Both come together when you install Node.js from nodejs.org

---

## 🚀 After Installing Node.js

1. **Restart PowerShell** (important!)
2. Navigate to your project:
   ```powershell
   cd "c:\Users\mvisw\Downloads\block_chain_egov-main (1)\block_chain_egov-main"
   ```
3. Run the app:
   ```powershell
   node run.js
   ```

---

## ✨ Quick Summary

| Step | Action |
|------|--------|
| 1 | Visit https://nodejs.org/ |
| 2 | Download LTS version |
| 3 | Install it |
| 4 | Restart PowerShell |
| 5 | Run `node run.js` |

---

## ❓ Still Having Issues?

### Check PATH

```powershell
# Show PATH
$env:PATH

# Should contain something like:
# C:\Program Files\nodejs
```

### Manual PATH Addition

If Node.js is installed but PowerShell can't find it:

1. Find your Node.js folder (usually `C:\Program Files\nodejs`)
2. Run this in PowerShell:
   ```powershell
   $env:PATH += ";C:\Program Files\nodejs"
   npm run dev
   ```

---

## 🎯 Recommended

1. **Download Node.js** from https://nodejs.org/
2. **Install the LTS version**
3. **Restart PowerShell**
4. **Run:** `node run.js`

That's it! Your app will start. 🚀

---

## Need More Help?

- Node.js Official: https://nodejs.org/
- Installation Guide: https://nodejs.org/en/download/
- Windows Specific: https://nodejs.org/en/download/package-manager/#windows

---

**Don't worry, this is normal! Just install Node.js and you're good to go.** ✅
