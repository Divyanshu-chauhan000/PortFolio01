import React, { useState } from "react";
import axios from "axios";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock, FaPaperPlane } from "react-icons/fa";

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
    <section id="contact" className="relative py-10 md:py-12">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2
            className="section-title mb-4"
          >
            Get in touch
          </h2>
          <p className="section-copy mx-auto max-w-xl text-sm sm:text-base">
            For full-time roles, freelance work, or collaboration, send me a message.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left - Contact Info */}
          <div className="space-y-8">
            <h3 className="mb-6 text-2xl font-semibold text-white">Contact details</h3>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 flex items-center justify-center text-indigo-500 flex-shrink-0">
                  <FaPhone />
                </div>
                <div>
                  <h4 className="font-medium text-gray-200 mb-1">Phone</h4>
                  <a className="text-gray-400 text-sm" href="tel:+919720619887">
                    +91 9720619887
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-6 h-6 flex items-center justify-center text-indigo-500 flex-shrink-0">
                  <FaEnvelope />
                </div>
                <div>
                  <h4 className="font-medium text-gray-200 mb-1">Email</h4>
                  <a
                    className="text-gray-400 text-sm"
                    href="mailto:divyanshuchauhan2027@gmail.com"
                  >
                    divyanshuchauhan2027@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-6 h-6 flex items-center justify-center text-indigo-500 flex-shrink-0">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h4 className="font-medium text-gray-200 mb-1">Location</h4>
                  <p className="text-gray-400 text-sm">Dhampur-246761, Bijnor</p>
                  <p className="text-gray-400 text-sm">Uttar Pradesh, India</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-6 h-6 flex items-center justify-center text-indigo-500 flex-shrink-0">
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
          <div
            className="border-t border-gray-700 pt-6 sm:pt-8"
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
                  className="form-control w-full rounded-md px-4 py-3 text-sm transition-all"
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
                  className="form-control w-full rounded-md px-4 py-3 text-sm transition-all"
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
                  className="form-control w-full resize-none rounded-md px-4 py-3 text-sm transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="button-primary w-full disabled:cursor-not-allowed disabled:opacity-50 sm:text-base"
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
              </button>

              {status === "sending" && (
                <p className="text-center text-[12px] text-gray-500 -mt-2">
                  This can take 5-15 seconds (email sending)...
                </p>
              )}

              {/* Success / Error Message */}
              {responseMsg && (
                <div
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
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
