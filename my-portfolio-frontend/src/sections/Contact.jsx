import React, { useState } from "react";
import axios from "axios";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock, FaPaperPlane } from "react-icons/fa";
import { motion } from "framer-motion";

// Use environment variable for backend URL (works for both local + production)
const API_BASE = import.meta.env.VITE_API_URL || "https://portfolio-68re.onrender.com";

// For local backend testing, set VITE_API_URL=http://localhost:3000 in .env file

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(""); // idle | sending | success | error
  const [responseMsg, setResponseMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setResponseMsg("");

    try {
      const res = await axios.post(`${API_BASE}/contact-details`, {
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      }, {
        timeout: 15000, // 15 seconds timeout
      });

      if (res.data?.success) {
        setStatus("success");
        setResponseMsg(res.data.message);
        setName("");
        setEmail("");
        setMessage("");
      } else {
        throw new Error(res.data?.message || "Failed to send");
      }
    } catch (error) {
      setStatus("error");

      let errMsg = "Failed to send message. Please try again.";

      if (error.code === 'ECONNABORTED') {
        errMsg = "Request timed out. The backend might be slow or down. Please try again later or email directly.";
      } else if (error.response?.data?.message) {
        errMsg = error.response.data.message;
      } else if (error.message) {
        errMsg = error.message;
      }

      setResponseMsg(errMsg);
      console.error("Contact form error:", error);

      if (error.response?.data) {
        console.log("Backend response data:", error.response.data);
      }
    }
  };

  const resetStatus = () => {
    setStatus("");
    setResponseMsg("");
  };

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-20 relative">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[180px] pointer-events-none"></div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-400 via-sky-300 to-emerald-300 bg-clip-text text-transparent mb-4"
          >
            Get In Touch
          </motion.h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base">
            Have a project in mind or want to collaborate? Let's build something great together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left - Contact Info */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-white mb-6">
              Let's build something <span className="text-indigo-400">great</span> together
            </h3>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0e1424] border border-indigo-500/30 flex items-center justify-center text-indigo-400 flex-shrink-0">
                  <FaPhone />
                </div>
                <div>
                  <h4 className="font-medium text-gray-200 mb-1">Phone</h4>
                  <p className="text-gray-400 text-sm">+91 9720619887</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0e1424] border border-indigo-500/30 flex items-center justify-center text-indigo-400 flex-shrink-0">
                  <FaEnvelope />
                </div>
                <div>
                  <h4 className="font-medium text-gray-200 mb-1">Email</h4>
                  <p className="text-gray-400 text-sm">chauhandivyanshu2026@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0e1424] border border-indigo-500/30 flex items-center justify-center text-indigo-400 flex-shrink-0">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h4 className="font-medium text-gray-200 mb-1">Location</h4>
                  <p className="text-gray-400 text-sm">Dhampur-246761, Bijnor</p>
                  <p className="text-gray-400 text-sm">Uttar Pradesh, India</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#0e1424] border border-indigo-500/30 flex items-center justify-center text-indigo-400 flex-shrink-0">
                  <FaClock />
                </div>
                <div>
                  <h4 className="font-medium text-gray-200 mb-1">Availability</h4>
                  <p className="text-gray-400 text-sm">Mon - Fri: 9:00 AM - 5:00 PM</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <p className="text-gray-400 text-sm italic">
                Open to full-time roles, freelance projects, and collaborations.
              </p>
            </div>
          </div>

          {/* Right - Contact Form */}
          <motion.div 
            className="bg-[#0b0f1a]/95 border border-gray-800/90 rounded-2xl p-6 sm:p-8 shadow-2xl shadow-black/50"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-lg font-semibold text-white mb-6">Send a message</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="text-gray-300 text-sm block mb-2">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  required
                  className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 text-gray-100 text-sm placeholder:text-gray-500 focus:border-indigo-400 focus:ring-1 focus:ring-indigo-500/50 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label htmlFor="email" className="text-gray-300 text-sm block mb-2">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 text-gray-100 text-sm placeholder:text-gray-500 focus:border-indigo-400 focus:ring-1 focus:ring-indigo-500/50 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label htmlFor="message" className="text-gray-300 text-sm block mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project or opportunity..."
                  required
                  rows={4}
                  className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-3 text-gray-100 text-sm placeholder:text-gray-500 focus:border-indigo-400 focus:ring-1 focus:ring-indigo-500/50 focus:outline-none transition-all resize-none"
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileHover={{ scale: status === "sending" ? 1 : 1.005 }}
                whileTap={{ scale: 0.985 }}
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-sky-500 text-white font-semibold shadow-lg shadow-indigo-500/25 hover:from-indigo-400 hover:to-sky-400 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base"
              >
                {status === "sending" ? (
                  <>
                    <span className="animate-spin">⟳</span>
                    Sending your message...
                  </>
                ) : (
                  <>
                    <FaPaperPlane />
                    Send Message
                  </>
                )}
              </motion.button>

              {status === "sending" && (
                <p className="text-center text-[12px] text-gray-500 -mt-2">
                  This can take 5-15 seconds (email sending)...
                </p>
              )}

              {/* Success / Error Message */}
              {responseMsg && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`text-sm px-4 py-3 rounded-lg border ${
                    status === "success"
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                      : "bg-red-500/10 border-red-500/30 text-red-400"
                  }`}
                >
                  {responseMsg}
                  {status === "success" && (
                    <button
                      onClick={resetStatus}
                      className="ml-2 underline hover:no-underline text-emerald-400"
                    >
                      Send another
                    </button>
                  )}
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
