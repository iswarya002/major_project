# 🚀 Starting the Blockchain eGov Application

Choose your preferred method to start the application:

## **Method 1: Using run.js (Recommended for Node.js users)**

```powershell
node run.js
```

**Pros:**
- ✅ Simple one-command startup
- ✅ Automatic browser opening
- ✅ Cross-platform (Windows, Mac, Linux)
- ✅ Better error handling

**What it does:**
1. Checks if dependencies are installed
2. Installs dependencies if needed
3. Starts Vite dev server
4. Automatically opens browser to http://localhost:5173

---

## **Method 2: Using Batch Script (Easiest for Windows)**

Double-click the file in your file explorer:
```
start-simple.bat
```

Or run from PowerShell:
```powershell
.\start-simple.bat
```

**Pros:**
- ✅ Easiest - just double-click
- ✅ No additional knowledge needed
- ✅ Simple batch script

---

## **Method 3: Using PowerShell Script**

```powershell
.\start.ps1
```

**Pros:**
- ✅ More features
- ✅ PowerShell specific functionality

---

## **Method 4: Manual npm Commands**

Open PowerShell and run:

### **Start both frontend and backend:**
```powershell
npm run dev-all
```

### **Start backend only:**
```powershell
npm run server
```

### **Start frontend only:**
```powershell
npm run dev
```

---

## 🎯 Recommended: Start with run.js

For most users, we recommend:

```powershell
node run.js
```

This is the most reliable and handles everything automatically.

---

## ✅ What Success Looks Like

After starting, you should see:

```
========================================
🚀 Blockchain eGov Application Launcher
========================================

✅ Dependencies already installed

🚀 Starting Vite development server...
   Compiling project...

📱 Opening browser at http://localhost:5173...

========================================
✅ Application is ready!
📧 Frontend: http://localhost:5173
🔧 Backend:  http://localhost:4000
========================================
Press Ctrl+C to stop
```

Then your browser opens automatically to the login page.

---

## 🔐 Login Immediately

Once the app opens, login with demo credentials:

**Citizen:**
```
Role: 👤 Citizen
Username: citizen1
Password: pass123
```

**Officer:**
```
Role: 👨‍💼 Government Officer
Username: officer1
Password: pass123
```

---

## 🆘 Troubleshooting

### "node is not recognized" error

Node.js might not be in your PATH. Try:

```powershell
# Use the batch file instead
.\start-simple.bat
```

Or install Node.js from https://nodejs.org/

### "npm is not recognized" error

npm comes with Node.js. If you have Node.js installed:

```powershell
# Try with full path (Windows example)
"C:\Program Files\nodejs\npm" install

# Or just use the batch file
.\start-simple.bat
```

### Browser doesn't open automatically

The app still runs! Just visit manually:
```
http://localhost:5173
```

### Port 5173 is already in use

Vite will automatically use the next available port (5174, 5175, etc.).  
Check the terminal for the actual port being used.

### Compilation errors

Try these steps:

```powershell
# Clear npm cache
npm cache clean --force

# Delete node_modules
rmdir node_modules /s /q

# Reinstall
npm install

# Try again
node run.js
```

---

## 📁 Project Structure

Everything you need is in this folder:

```
block_chain_egov-main/
├── src/                    ← React components
│   ├── App.jsx            ← Main app routing
│   ├── main.jsx           ← Entry point
│   ├── components/        ← Login, Register, Dashboards
│   └── services/          ← API client
├── run.js                 ← Launcher script ⭐
├── start-simple.bat       ← Windows batch starter
├── start.ps1              ← PowerShell starter
├── package.json           ← Dependencies
├── vite.config.js         ← Vite config
└── server.js              ← Backend server
```

---

## 🎨 First Time Using the App?

1. **Choose a startup method** (we recommend `node run.js`)
2. **Login or Register**
3. **Try the demo:**
   - Citizen: Submit a request, check status
   - Officer: View and approve/reject requests

---

## 🔄 Development Workflow

Once running, the app will:
- ✅ Auto-refresh when you edit files
- ✅ Show compilation errors in terminal
- ✅ Keep hot module replacement (HMR) enabled

Just save files and see changes instantly!

---

## ❌ To Stop

Press `Ctrl + C` in the terminal where the app is running.

---

## ✨ Ready to Start?

Pick your favorite method above and run the command! 🎉

**Quick reminder:**
```powershell
node run.js
```

That's all you need!
