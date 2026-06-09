const mongoose = require('mongoose');
const dns = require('dns');

// Force IPv4 first — fixes MongoDB Atlas + Render connection problems
dns.setDefaultResultOrder('ipv4first');

dns.setServers([
  '1.1.1.1',
  '8.8.8.8'
]);

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      console.warn("⚠️ MONGODB_URI not set — skipping DB connection (email will still work)");
      return;
    }
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB connected successfully");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
  }
};

module.exports = connectDB;