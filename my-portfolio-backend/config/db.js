const mongoose = require('mongoose');
const dns = require('dns');

// Force IPv4 first — helps with MongoDB Atlas SRV lookups on Render / cloud platforms
dns.setDefaultResultOrder('ipv4first');

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      console.warn("⚠️ MONGODB_URI not set — skipping DB connection (email will still work)");
      return;
    }

    await mongoose.connect(process.env.MONGODB_URI, {
      // Force IPv4 — fixes "querySrv ENOTFOUND" on many cloud providers
      family: 4,
      serverSelectionTimeoutMS: 15000,
      connectTimeoutMS: 15000,
    });

    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);

    if (error.message.includes('querySrv') || error.code === 'ECONNREFUSED' || error.code === 'ENOTFOUND') {
      console.log("\n   === MongoDB SRV Connection Fix ===");
      console.log("   This usually happens on local Windows or some networks with mongodb+srv://");
      console.log("   Solutions:");
      console.log("   1. Use the NON-SRV connection string from MongoDB Atlas (recommended for local)");
      console.log("      → Atlas → Connect → 'Connect with MongoDB Compass' → copy the long mongodb:// string");
      console.log("   2. Run locally with: npm run dev:local   (forces IPv4)");
      console.log("   3. On Render → make sure 0.0.0.0/0 is allowed in Atlas Network Access\n");
    }

    // Log more details in development
    if (process.env.NODE_ENV !== 'production') {
      console.error(error);
    }
  }
};

module.exports = connectDB;