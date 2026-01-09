# 🚀 How to Start the Application

## Quick Start (Recommended)

Simply run this command in PowerShell from the project directory:

```powershell
node run.js
```

That's it! The script will:
1. ✅ Check if dependencies are installed
2. ✅ Install dependencies if needed
3. ✅ Start the Vite development server
4. ✅ Automatically open your browser to `http://localhost:5173`
5. ✅ Display helpful information about the app

## What You'll See

When you run `node run.js`, you should see:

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

Then your browser will automatically open the login page!

## Alternative: Manual Start

If you prefer to start manually:

```powershell
# Terminal 1: Start Backend
npm run server

# Terminal 2: Start Frontend  
npm run dev

# Both together:
npm run dev-all
```

## ✅ You're Ready!

Once started, you should see:
- **Login Page** with role selector
- **Option to Login** or Register
- Full application interface

## 🔐 Demo Credentials

To test the app immediately:

**Citizen Login:**
- Username: `citizen1`
- Password: `pass123`
- Role: 👤 Citizen

**Officer Login:**
- Username: `officer1`
- Password: `pass123`
- Role: 👨‍💼 Government Officer

## 🆘 Troubleshooting

### Browser doesn't open automatically
- The app still runs! Just visit `http://localhost:5173` manually in your browser

### Port already in use
- Vite will use the next available port (5174, 5175, etc.)
- Check the terminal output for the actual port

### Dependencies installation fails
- Try running manually: `npm install`
- Check your internet connection
- Make sure Node.js is installed: `node --version`

### Can't connect to backend
- Make sure both frontend and backend are running
- Backend should be on `http://localhost:4000`
- Frontend on `http://localhost:5173` (or as shown in terminal)

## ✨ Now You Can:

✅ Register as Citizen or Officer with OTP verification
✅ Login with different roles
✅ Access separate dashboards
✅ Submit and track requests (Citizen)
✅ Review and process requests (Officer)
✅ Test the full application flow

---

**Enjoy using Blockchain eGov!** 🎉
