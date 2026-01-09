# ✅ SOLUTION - How to Fix "node is not recognized" Error

## What's Happening

You're trying to run `node run.js` but PowerShell says:
```
node : The term 'node' is not recognized
```

This means **Node.js is not installed on your computer**.

---

## ✅ THE FIX

### **Step 1: Install Node.js**

**Go here:** https://nodejs.org/

🖱️ Click the big green **"LTS"** button

⬇️ This downloads Node.js

💾 Run the installer file

✅ Follow the installation wizard:
- Click "Next" several times  
- Accept the license
- Choose installation folder (keep defaults)
- Click "Install"
- Click "Finish"

**Takes about 2-3 minutes**

---

### **Step 2: Restart PowerShell**

Close PowerShell completely (all windows).

Open PowerShell again.

---

### **Step 3: Verify Installation**

Type these commands to verify:

```powershell
node --version
```

Should show something like: `v18.18.0`

```powershell
npm --version
```

Should show something like: `9.6.7`

✅ **If you see version numbers, you're good!**

---

### **Step 4: Run Your App**

Navigate to your project:
```powershell
cd "c:\Users\mvisw\Downloads\block_chain_egov-main (1)\block_chain_egov-main"
```

Run the app:
```powershell
node run.js
```

✅ Your browser will open automatically!

---

## 🎯 Complete Step-by-Step

```
1. Visit https://nodejs.org/
   ↓
2. Click "LTS" button
   ↓
3. Run installer
   ↓
4. Click "Next" → "Next" → "Install" → "Finish"
   ↓
5. Close PowerShell
   ↓
6. Open PowerShell again
   ↓
7. cd c:\Users\mvisw\Downloads\block_chain_egov-main\ (1)\block_chain_egov-main
   ↓
8. node run.js
   ↓
9. Browser opens automatically ✅
```

---

## 💡 What is Node.js?

**Node.js** = JavaScript runtime environment

Think of it like this:
- Python needs "Python" to run
- Java needs "Java" to run
- JavaScript needs "Node.js" to run

Your application needs Node.js to work.

---

## 📦 What Gets Installed

When you install Node.js, you get:
- ✅ **node** - JavaScript runtime
- ✅ **npm** - Package manager (for dependencies)

Both are needed for your app!

---

## 🚨 Common Issues

### Issue: "Still can't run node after installing"
**Solution:** Restart PowerShell completely (close all windows)

### Issue: "Downloading takes forever"
**Solution:** This is normal, Node.js is ~200MB. Be patient!

### Issue: "I installed it but still doesn't work"
**Solution:**
1. Restart your computer
2. Try again

---

## 📞 Need Help?

### Check Installation
```powershell
# Find Node.js
Get-Command node
Get-Command npm
```

### Try Running npm Directly
```powershell
npm run dev
```

### Check PATH
```powershell
$env:PATH
```

Should include: `C:\Program Files\nodejs`

---

## ✅ After Installation

Your app can now:
- ✅ Install dependencies
- ✅ Start development server
- ✅ Hot reload files
- ✅ Build for production

All powered by Node.js!

---

## 🎉 You're Ready!

Once Node.js is installed:

1. Run: `node run.js`
2. App starts automatically
3. Browser opens to http://localhost:5173
4. Login with credentials or register
5. Enjoy! 🚀

---

## Quick Checklist

- [ ] Visited https://nodejs.org/
- [ ] Downloaded Node.js LTS
- [ ] Ran installer
- [ ] Restarted PowerShell
- [ ] Verified: `node --version` works
- [ ] Navigated to project folder
- [ ] Ran `node run.js`
- [ ] App opened in browser ✅

---

**That's it! You're done.** 🎊

If you still have issues, see `README_START.md` for more details.
