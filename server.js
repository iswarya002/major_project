const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const argon2 = require("argon2");
const app = express();

app.use(cors());
app.use(express.json());

// Basic rate limiting for auth endpoints to mitigate brute-force
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 6, // limit each IP to 6 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many requests from this IP, please try again later" },
});

// Mock JWT token (in production, use proper JWT library)
const generateToken = (username, role) => {
  return `mock-token-${username}-${role}-${Date.now()}`;
};

// Generate random 6-digit OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Mock users database (passwords may be plaintext for older entries; newly registered users are stored hashed)
const mockUsers = {
  citizen1: { password: "pass123", role: "citizen", email: "citizen1@example.com" },
  officer1: { password: "pass123", role: "officer", email: "officer1@example.com", verified: true },
  admin: { password: "admin123", role: "officer", email: "admin@example.com", verified: true },
};

// Mock OTP storage (in production, use a proper cache like Redis with expiration)
const otpStorage = {};

// Mock verified emails (in production, use a database)
const verifiedEmails = new Set();

// Authentication endpoint
// Login (with rate limiter)
app.post("/api/auth/login", authLimiter, async (req, res) => {
  const { username, password, role } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username and password required" });
  }

  const user = mockUsers[username];
  if (!user || user.role !== role) {
    return res.status(401).json({ message: "Invalid credentials or role mismatch" });
  }

  try {
    // If stored password looks like an Argon2 hash, verify it; otherwise compare plaintext and re-hash on success
    let passwordMatches = false;
    if (typeof user.password === "string" && user.password.startsWith("$argon2")) {
      passwordMatches = await argon2.verify(user.password, password);
    } else {
      passwordMatches = user.password === password;
      if (passwordMatches) {
        // Re-hash the plaintext password for improved security
        user.password = await argon2.hash(password);
      }
    }

    if (!passwordMatches) return res.status(401).json({ message: "Invalid credentials or role mismatch" });

    const token = generateToken(username, role);
    // Return user info without password
    const returned = { username, role, email: user.email, phone: user.phone, verified: user.verified };
    return res.json({ token, user: returned });
  } catch (err) {
    console.error("Login error", err);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// Send OTP endpoint
app.post("/api/auth/send-otp", authLimiter, (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: "Invalid email format" });
  }

  try {
    const otp = generateOTP();
    // Store OTP with email (expires in 10 minutes)
    otpStorage[email] = {
      otp,
      expiresAt: Date.now() + 10 * 60 * 1000, // 10 minutes
    };

    // In production, send OTP via email service (e.g., nodemailer, SendGrid)
    // For demo, log to console
    console.log(`📧 OTP for ${email}: ${otp}`);

    return res.json({
      message: `OTP sent to ${email}. Demo OTP: ${otp}`,
      demoOTP: otp, // Remove this in production
    });
  } catch (err) {
    console.error("Send OTP error", err);
    return res.status(500).json({ message: "Failed to send OTP" });
  }
});

// Verify OTP endpoint
app.post("/api/auth/verify-otp", authLimiter, (req, res) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    return res.status(400).json({ message: "Email and OTP are required" });
  }

  try {
    const storedOtpData = otpStorage[email];

    if (!storedOtpData) {
      return res.status(400).json({ message: "OTP not found. Please request a new OTP." });
    }

    // Check if OTP has expired
    if (Date.now() > storedOtpData.expiresAt) {
      delete otpStorage[email];
      return res.status(400).json({ message: "OTP has expired. Please request a new OTP." });
    }

    // Verify OTP
    if (storedOtpData.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    // Mark email as verified
    verifiedEmails.add(email);
    delete otpStorage[email];

    return res.json({ message: "Email verified successfully" });
  } catch (err) {
    console.error("Verify OTP error", err);
    return res.status(500).json({ message: "Failed to verify OTP" });
  }
});

// Registration endpoint (validates policy, hashes password, requires verified email)
app.post("/api/auth/register", authLimiter, async (req, res) => {
  const { username, password, email, phone, role = "citizen" } = req.body || {};

  if (!username || !password || !email || !phone) {
    return res.status(400).json({ message: "All fields are required" });
  }

  // Check if email is verified via OTP
  if (!verifiedEmails.has(email)) {
    return res.status(400).json({ message: "Email must be verified with OTP first" });
  }

  // Enforce password policy: 8-12 chars, upper, lower, number, special
  const pwRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,12}$/;
  if (!pwRegex.test(password)) {
    return res.status(400).json({ message: "Password must be 8-12 chars, include upper, lower, number, and special character" });
  }

  if (mockUsers[username]) {
    return res.status(409).json({ message: "Username already taken" });
  }

  try {
    const hashed = await argon2.hash(password);
    mockUsers[username] = { password: hashed, role, email, phone, verified: role === "officer" ? false : undefined };
    
    // Remove email from verified set after registration
    verifiedEmails.delete(email);
    
    const token = generateToken(username, role);
    const returned = { username, role, email, phone, verified: mockUsers[username].verified };
    return res.status(201).json({ token, user: returned });
  } catch (err) {
    console.error("Registration error", err);
    return res.status(500).json({ message: "Failed to register user" });
  }
});

// Get all requests (for officers)
app.get("/api/requests", (req, res) => {
  res.json([
    { id: 1, name: "Ravi Kumar", serviceType: "Birth Certificate", status: "Pending" },
    { id: 2, name: "Anjali Sharma", serviceType: "Income Certificate", status: "Approved" },
  ]);
});

// Get user's own requests
app.get("/api/requests/mine", (req, res) => {
  res.json([
    { id: 101, serviceType: "Birth Certificate", status: "Pending", createdAt: "2025-12-05" },
  ]);
});

// Create new request
app.post("/api/requests", (req, res) => {
  res.json({ id: 102, message: "Request submitted successfully", status: "Pending" });
});

// Update request status
app.put("/api/requests/:id/status", (req, res) => {
  res.json({ message: "Status updated successfully" });
});

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "Backend server running" });
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
});
