const handlebars = require("handlebars");
const fs = require("fs");
const path = require("path");
const nodemailer = require("nodemailer");
const Contact = require("../models/Contact");
require("dotenv").config();

// Recipient email - use env or fallback to your email
const RECIPIENT_EMAIL = process.env.EMAIL || "chauhandivyanshu2026@gmail.com";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false,
  },
});

// Professional email template for new contact submission
async function sendMail(name, email, message) {
  const subject = `New Portfolio Message from ${name}`;
  const templatePath = path.join(__dirname, "..", "templates/", "feedback.hbs");
  const template = handlebars.compile(fs.readFileSync(templatePath, "utf8"));
  const html = template({ 
    name, 
    email, 
    message,
    date: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
  });

  const mailOptions = {
    from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
    to: RECIPIENT_EMAIL,
    replyTo: email,
    subject,
    html,
  };

  await transporter.sendMail(mailOptions);
}

const postContactDetails = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Basic validation
    if (!name || !email || !message) {
      return res.status(400).json({ 
        success: false, 
        message: "Name, email and message are required." 
      });
    }

    // Simple email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        success: false, 
        message: "Please provide a valid email address." 
      });
    }

    // Send email notification FIRST (more important)
    console.log(`[Contact] Received message from ${name} <${email}>. Sending email...`);
    await sendMail(name, email, message);
    console.log(`[Contact] Email sent successfully to ${RECIPIENT_EMAIL}`);

    // Save to database (non-blocking for email)
    try {
      const contactEntry = new Contact({ name, email, message });
      await contactEntry.save();
    } catch (dbError) {
      console.error("DB save failed (email was sent):", dbError.message);
      // Don't fail the request if DB fails but email succeeded
    }

    return res.status(200).json({ 
      success: true, 
      message: "Thank you! Your message has been sent successfully. I'll get back to you soon." 
    });
  } catch (error) {
    console.error("=== CONTACT FORM ERROR ===");
    console.error("Error name:", error.name);
    console.error("Error message:", error.message);
    console.error("Error code:", error.code);
    console.error("Error responseCode:", error.responseCode);
    if (error.response) {
      console.error("SMTP Response:", error.response);
    }
    console.error("Stack:", error.stack);

    if (error.code === 'EAUTH' || error.responseCode === 535 || (error.message && error.message.includes('Invalid login'))) {
      return res.status(500).json({ 
        success: false, 
        message: "Email authentication failed. You must use a Gmail App Password (16 characters). Check backend logs." 
      });
    }

    if (error.code === 'ETIMEDOUT' || error.message.includes('timeout')) {
      return res.status(500).json({ 
        success: false, 
        message: "Email sending timed out. Gmail might be slow right now. Try again in a minute." 
      });
    }

    return res.status(500).json({ 
      success: false, 
      message: "Something went wrong while sending your message. Please try again or email me directly." 
    });
  }
};

module.exports = postContactDetails;
