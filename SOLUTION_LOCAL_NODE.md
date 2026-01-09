# 🚀 How to Start (Node.js Not in PATH)

## ✅ Solution: Use Local Node.js Installation

The project includes a local `node` folder. Use these startup scripts instead:

---

## **Method 1: Batch File (Easiest) ⭐**

**Double-click this file:**
```
start-local.bat
```

Or run in PowerShell:
```powershell
.\start-local.bat
```

---

## **Method 2: PowerShell Script**

Run this in PowerShell:
```powershell
.\start-local.ps1
```

---

## **What These Scripts Do**

1. ✅ Find the local Node.js installation
2. ✅ Add it to PATH for this session
3. ✅ Check for node_modules
4. ✅ Install dependencies if needed
5. ✅ Start the dev server
6. ✅ Show server information

---

## **You'll See**

```
========================================
🚀 Blockchain eGov Application Launcher
========================================

✅ Node.js found
✅ Dependencies already installed

🚀 Starting development server...
   Compiling project...

========================================
✅ Application is ready!
📧 Frontend: http://localhost:5173
🔧 Backend:  http://localhost:4000
========================================

Press Ctrl+C to stop
```

Then open browser to: **http://localhost:5173**

---

## **Login Credentials**

### Citizen:
```
Username: citizen1
Password: pass123
Role: 👤 Citizen
```

### Officer:
```
Username: officer1
Password: pass123
Role: 👨‍💼 Government Officer
```

---

## **Why the Original Method Didn't Work**

The error message showed:
```
node : The term 'node' is not recognized
```

This happens when Node.js isn't in your system PATH. The local scripts fix this by:
- Finding the `node` folder in your project
- Adding it to PATH for the session
- Using npm and node from that folder

---

## **Recommended: Use start-local.bat**

Just double-click it in your file explorer:
```
start-local.bat
```

It's the easiest method and handles everything automatically!

---

## **Alternative: Add Node.js to System PATH**

If you want to use `node` command globally:

1. Find your Node.js installation folder
2. Add it to Windows System Environment Variables PATH
3. Restart PowerShell
4. Then `node run.js` will work

---

## ✨ You're Ready!

Use one of these to start:
- 🖱️ **Double-click:** `start-local.bat`
- 💻 **PowerShell:** `.\start-local.ps1`

App opens automatically in your browser! 🎉
