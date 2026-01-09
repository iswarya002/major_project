## 🚀 Quick Start Guide

### Prerequisites
- Node.js v18+ installed
- npm available in PATH

### Installation & Setup

1. **Navigate to project directory:**
   ```powershell
   cd "c:\Users\mvisw\Downloads\block_chain_egov-main (1)\block_chain_egov-main"
   ```

2. **Install dependencies (if not already installed):**
   ```powershell
   npm install
   ```

3. **Run the application:**

   **Option A: Start both frontend and backend together**
   ```powershell
   npm run dev-all
   ```

   **Option B: Start backend and frontend separately**
   
   Terminal 1 - Backend:
   ```powershell
   npm run server
   ```
   
   Terminal 2 - Frontend:
   ```powershell
   npm run dev
   ```

4. **Open in Browser:**
   - Frontend: `http://localhost:5173` (or next available port)
   - Backend: `http://localhost:4000`

---

## 👥 Testing Both Roles

### **Citizen User:**
1. Go to Login page
2. Select role: **"👤 Citizen"**
3. Username: `citizen1`
4. Password: `pass123`
5. Click **Sign In**
6. You'll see the **Citizen Dashboard** with:
   - Statistics (Total, Pending, Approved, Rejected requests)
   - New Request form
   - Your request history

### **Officer User:**
1. Go to Login page
2. Select role: **"👨‍💼 Government Officer"**
3. Username: `officer1` (or `admin`)
4. Password: `pass123` (or `admin123` for admin)
5. Click **Sign In**
6. You'll see the **Officer Dashboard** with:
   - Statistics dashboard
   - Request filtering options
   - Table of all citizen requests
   - Approve/Reject actions

---

## 📝 Testing Registration with OTP

1. Click **"Register here"** from login page
2. Select your role (Citizen or Officer)
3. Fill in all fields:
   - Username (must be unique)
   - Email (any email format works in demo)
   - Phone number
   - Password (must be 8-12 chars with upper, lower, number, special char)
4. Click **"Send OTP to Email"**
5. In demo mode, OTP will appear in:
   - Console/Terminal where backend is running
   - Response message on screen
6. Enter the 6-digit OTP
7. Click **"Verify OTP"**
8. Click **"Complete Registration"**
9. You'll be automatically logged in to the appropriate dashboard

---

## 🎯 Features to Try

### As Citizen:
- ✅ Submit a new request with service type
- ✅ Upload a document (PDF/JPG/PNG)
- ✅ View request history
- ✅ Track request status
- ✅ See request statistics

### As Officer:
- ✅ View all citizen requests in table format
- ✅ Filter requests by status (All, Pending, Approved, Rejected)
- ✅ Click "View Details" to see full request information
- ✅ Approve pending requests
- ✅ Reject pending requests
- ✅ See verification status badge

---

## 🔐 OTP Demo Mode

In demo mode, the OTP is displayed:
1. **In browser**: Shown in the response message ("Demo OTP: XXXXXX")
2. **In console**: Check your terminal/console where backend is running

Example console output:
```
📧 OTP for test@example.com: 123456
```

**Note:** In production, OTP would be sent via email service (SendGrid, AWS SES, etc.)

---

## 📊 Different Dashboard Layouts

### Citizen Dashboard:
- Card-based layout (grid)
- Focus on personal requests
- Simple form for submitting requests
- Status tracking in card view

### Officer Dashboard:
- Table-based layout (professional admin view)
- Shows all citizen requests
- Filter and bulk view
- Modal for detailed review
- Action buttons (Approve/Reject)

---

## 🔒 Password Policy

Passwords must have:
- **Length**: 8-12 characters
- **Uppercase**: At least one (A-Z)
- **Lowercase**: At least one (a-z)
- **Number**: At least one (0-9)
- **Special Character**: At least one (!@#$%^&*, etc.)

**Example valid password**: `SecurePass1!`

---

## 🐛 Troubleshooting

### Port Already in Use
If port 5173 or 4000 is already in use:
- Vite will automatically use next available port (5174, 5175, etc.)
- Check your terminal for the actual port being used

### Module Not Found
```powershell
npm install
```

### Backend not connecting
- Ensure backend is running on port 4000
- Check console for error messages
- Verify API_BASE in `src/services/api.js` matches backend URL

### OTP Not Working in Registration
- The email field accepts any format in demo mode
- OTP expires after 10 minutes
- Check console/terminal for generated OTP
- Make sure you're entering exactly 6 digits

---

## 📚 File Structure

```
src/
├── App.jsx                      # Main app routing
├── main.jsx                     # React entry point
├── components/
│   ├── Login.jsx               # Login page
│   ├── Register.jsx            # Registration with OTP
│   ├── CitizenDashboard.jsx    # Citizen interface
│   ├── OfficerDashboard.jsx    # Officer interface
│   ├── Auth.css                # Auth page styling
│   └── Dashboard.css           # Dashboard styling
└── services/
    └── api.js                  # API client
```

---

## 💡 Key Implementation Details

1. **OTP System**
   - Generated: 6 random digits
   - Expiry: 10 minutes
   - Storage: In-memory (use Redis in production)
   - Verification: Required before registration

2. **Role-Based Access**
   - Citizens → CitizenDashboard (`/citizen-dashboard`)
   - Officers → OfficerDashboard (`/officer-dashboard`)
   - Automatic redirect on login
   - Logout clears authentication

3. **Password Security**
   - Hashed with Argon2
   - Policy enforced on registration
   - Validation on both frontend and backend

4. **API Design**
   - RESTful endpoints
   - Rate limiting (6 requests per 15 minutes)
   - Proper HTTP status codes
   - JSON request/response format

---

## 🎨 Styling

- **Purple Theme**: Citizen Dashboard
- **Blue Theme**: Officer Dashboard
- **Responsive**: Works on mobile, tablet, desktop
- **Accessibility**: Proper color contrast and labels
- **Animations**: Smooth transitions and hover effects

---

**Ready to test? Start the application and explore both user roles!** 🎉
