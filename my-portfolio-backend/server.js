const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const userRouter = require('./routes/userRoutes');
const contactRouter = require('./routes/Contact');
const reviewRouter = require('./routes/reviewRoutes');
require('dotenv').config();

const dns = require('dns');
dns.setDefaultResultOrder('ipv4first');
dns.setServers([
  '8.8.8.8',
  '1.1.1.1'
])
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS - allow your deployed frontend + localhost for development
const allowedOrigins = [
  'https://portfolio-main-vt9w-quhzyxba5.vercel.app',
  'https://your-new-domain.vercel.app', // update when you redeploy
  'http://localhost:5173',
  'http://localhost:3000',
];

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps, Postman, curl)
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(null, true); // for now allow all; tighten later if needed
  },
  credentials: true,
}));

// Connect to MongoDB
connectDB();

// Verify email transporter on startup (very important for Gmail)
require('dotenv').config();
const nodemailer = require('nodemailer');

const verifyEmailTransporter = async () => {
  if (!process.env.GMAIL_USER || !process.env.GMAIL_PASS) {
    console.log("⚠️  WARNING: GMAIL_USER or GMAIL_PASS not found in environment variables");
    return;
  }

  const testTransporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_PASS,
    },
    tls: { rejectUnauthorized: false },
  });

  try {
    await testTransporter.verify();
    console.log("✅ Gmail SMTP transporter verified successfully!");
  } catch (err) {
    console.error("❌ Email verification FAILED:", err.message);
    console.log("\n   COMMON FIXES:");
    console.log("   1. You MUST use a Gmail App Password (not your normal password)");
    console.log("   2. Go to https://myaccount.google.com/apppasswords");
    console.log("   3. Make sure 2-Step Verification is enabled on your Google account");
    console.log("   4. If on Render → add GMAIL_USER, GMAIL_PASS, EMAIL as Environment Variables\n");
  }
};

verifyEmailTransporter();

// Routes
app.use("/test", userRouter);
app.use("/", contactRouter);
app.use("/reviews", reviewRouter);

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Portfolio backend is running" });
});

// Quick test route to manually test email sending (for debugging)
app.post("/test-email", async (req, res) => {
  try {
    const { name = "Test User", email = "test@example.com", message = "This is a test message from /test-email route." } = req.body;
    
    const testTransporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
      tls: { rejectUnauthorized: false },
    });

    await testTransporter.sendMail({
      from: `"Test" <${process.env.GMAIL_USER}>`,
      to: process.env.EMAIL || "chauhandivyanshu2026@gmail.com",
      subject: "Test Email from Portfolio Backend",
      text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
    });

    res.json({ success: true, message: "Test email sent successfully!" });
  } catch (err) {
    console.error("Test email failed:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});

// Port - important for Render / cloud platforms
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});