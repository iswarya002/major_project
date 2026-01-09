# 🎯 Getting Started - Complete Guide

## ✨ Your Application is Ready!

All files have been created and configured. Here's everything you need to know:

---

## ⚠️ **IMPORTANT: Node.js Requirement**

Your system needs **Node.js** to run this application.

### Check if Node.js is installed:
```powershell
node --version
npm --version
```

### If you get "not recognized" error:

👉 **See the file:** `NODEJS_NOT_FOUND.md` for complete instructions

Quick fix:
1. Download from: https://nodejs.org/ (LTS version)
2. Install it
3. **Restart PowerShell**
4. Then run: `node run.js`

---

## 🚀 **Start the Application**

### **Quickest Method** ⭐
```powershell
node run.js
```
- ✅ Automatic dependency installation
- ✅ Automatic browser opening
- ✅ Full error handling
- ✅ Cross-platform (Windows, Mac, Linux)

### **Alternative: Windows Batch File**
Double-click this file in your file explorer:
```
start-simple.bat
```

### **Alternative: npm commands**
```powershell
npm run dev-all
```

---

## 📂 **What's in the Project**

### **Startup Files** (Choose ONE)
- `run.js` ⭐ - Recommended (Node.js script)
- `start-simple.bat` - Windows batch file
- `start.ps1` - PowerShell script
- `start.bat` - Original batch file

### **Source Code** (`src/` folder)
- `App.jsx` - Main app routing
- `main.jsx` - React entry point
- `components/` - Login, Register, Dashboards
- `services/` - API client

### **Documentation**
- `NODEJS_NOT_FOUND.md` - **👈 Read this if node is not found**
- `STARTUP.md` - Detailed startup instructions
- `START_HERE.md` - Quick start guide
- `QUICK_START.md` - Testing guide
- `IMPLEMENTATION.md` - Feature documentation
- `CHANGES.md` - What was added
- `VERIFICATION.md` - Verification checklist

---

## 🔐 **Features Implemented**

✅ **OTP Registration**
- Send OTP to email
- Verify OTP (6 digits)
- Complete registration
- Works for Citizen and Officer

✅ **Citizen Dashboard** 👤
- Submit government service requests
- Track request status
- View request history
- Statistics dashboard

✅ **Officer Dashboard** 👨‍💼
- View all citizen requests
- Filter by status
- Approve/reject requests
- Detailed request review

✅ **Security**
- OTP-based email verification
- Password hashing (Argon2)
- Rate limiting
- Role-based access control

---

## 👥 **Test Credentials**

### **Citizen User**
```
Role: 👤 Citizen
Username: citizen1
Password: pass123
```

### **Officer User**
```
Role: 👨‍💼 Government Officer
Username: officer1
Password: pass123
```

### **Or Register New Account**
1. Click "Register here"
2. Fill form with:
   - Username (any unique name)
   - Email (any format works in demo)
   - Phone number
   - Strong password (8-12 chars, mixed case, number, special char)
3. Click "Send OTP"
4. Copy OTP from console or response message
5. Verify OTP
6. Complete registration
7. Auto-login to dashboard

---

## 🎯 **Quick Start Steps**

### **Step 1: Open PowerShell**
Navigate to your project folder:
```powershell
cd "c:\Users\mvisw\Downloads\block_chain_egov-main (1)\block_chain_egov-main"
```

### **Step 2: Start the Application**
```powershell
node run.js
```

### **Step 3: Wait for Browser**
- The app will automatically install dependencies (first time only)
- Vite dev server will start
- Your browser will open to http://localhost:5173

### **Step 4: Login or Register**
- Use demo credentials above, OR
- Click "Register here" for new account

### **Step 5: Explore**
- Try both Citizen and Officer roles
- Submit requests as Citizen
- Review/approve as Officer

---

## 📊 **Application URLs**

| Component | URL |
|-----------|-----|
| **Frontend** | http://localhost:5173 |
| **Backend API** | http://localhost:4000 |
| **Health Check** | http://localhost:4000/health |

---

## ❌ **Stopping the Application**

Press `Ctrl + C` in the PowerShell window where the app is running.

---

## 🆘 **Troubleshooting**

### **Problem: "node is not recognized"**
**Solution 1:** Use batch file instead
```powershell
.\start-simple.bat
```

**Solution 2:** Install Node.js from https://nodejs.org/

### **Problem: Browser doesn't open**
**Solution:** Manually visit http://localhost:5173

### **Problem: Port already in use**
**Solution:** Vite will use next available port. Check terminal for actual port.

### **Problem: Dependencies won't install**
**Solution:** Try manually
```powershell
npm install
node run.js
```

### **Problem: Compilation error**
**Solution:** Clear and reinstall
```powershell
rmdir node_modules /s /q
npm install
node run.js
```

---

## 📁 **Project Structure**

```
block_chain_egov-main/
│
├── 📄 run.js                    ← Use this to start ⭐
├── 📄 start-simple.bat          ← Or this
│
├── 📁 src/
│   ├── App.jsx                  ← Main routing
│   ├── main.jsx                 ← Entry point
│   ├── App.css
│   ├── components/
│   │   ├── Login.jsx            ← Login page
│   │   ├── Register.jsx         ← Registration with OTP
│   │   ├── CitizenDashboard.jsx ← Citizen interface
│   │   ├── OfficerDashboard.jsx ← Officer interface
│   │   ├── Auth.css
│   │   └── Dashboard.css
│   └── services/
│       └── api.js               ← API client
│
├── 📄 package.json              ← Dependencies
├── 📄 vite.config.js            ← Vite configuration
├── 📄 server.js                 ← Backend server
├── 📄 index.html                ← HTML entry point
│
├── 📄 STARTUP.md                ← Start guide
├── 📄 IMPLEMENTATION.md         ← Feature docs
└── 📄 QUICK_START.md            ← Testing guide
```

---

## ✨ **Features to Try**

### **As Citizen:**
1. Login with `citizen1 / pass123`
2. Go to "📝 New Request" button
3. Fill in:
   - Full name
   - Email
   - Phone
   - Address
   - Service type (e.g., Birth Certificate)
4. Upload a document (PDF/JPG/PNG)
5. Click "Submit Request"
6. View your requests below

### **As Officer:**
1. Login with `officer1 / pass123`
2. See all citizen requests in a table
3. Filter by status (Pending, Approved, Rejected)
4. Click "View Details" on any request
5. In the modal, click "✓ Approve" or "✕ Reject"

---

## 🎨 **Visual Differences**

### **Citizen Dashboard**
- 🟣 Purple theme
- Card-based layout
- Personal request focus
- Submit form interface

### **Officer Dashboard**
- 🔵 Blue theme
- Professional table layout
- All requests view
- Admin interface

---

## 📚 **Documentation Files**

| File | Purpose |
|------|---------|
| `STARTUP.md` | Startup options and troubleshooting |
| `START_HERE.md` | Quick reference |
| `QUICK_START.md` | Testing guide with examples |
| `IMPLEMENTATION.md` | Complete feature documentation |
| `CHANGES.md` | What was added and changed |
| `VERIFICATION.md` | Feature checklist |

---

## 🔐 **Security Notes**

- **OTP:** 6-digit code, expires in 10 minutes
- **Password:** Must be 8-12 characters with uppercase, lowercase, number, and special character
- **Authentication:** Token-based (JWT mock in demo)
- **Rate Limiting:** 6 requests per 15 minutes on auth endpoints
- **Data:** All stored in-memory (reset when server restarts)

---

## 🚀 **Ready to Launch?**

Everything is set up and ready to go!

### **Just run:**
```powershell
node run.js
```

That's it! The application will:
1. Install dependencies (if needed)
2. Start the development server
3. Open your browser automatically
4. You're ready to use the app!

---

## 💡 **Tips**

✅ **First Time?** Start with `node run.js`
✅ **Demo Password?** Remember password policy: 8-12 chars, uppercase, lowercase, number, special char
✅ **Browser Issue?** Manually visit http://localhost:5173
✅ **Need Backend?** It starts automatically with the frontend
✅ **Hot Reload?** Edit files and changes appear instantly!

---

## ✅ **Verification Checklist**

Before running, verify:
- [ ] You're in the correct project folder
- [ ] You have Node.js installed (node --version)
- [ ] You have npm installed (npm --version)
- [ ] All files are present (run.js, package.json, src/App.jsx)

---

**Congratulations! Your Blockchain eGov application is ready to run!** 🎉

**Next Step:** Run `node run.js` and enjoy! 🚀
