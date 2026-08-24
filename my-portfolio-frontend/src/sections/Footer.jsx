import React from "react";
import { FaGithub, FaInstagram } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";
import { motion } from "framer-motion";

const footerLinks = ["Home", "About", "Skills", "Projects", "Contact"];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-800/70">
      <div className="max-w-6xl mx-auto py-10 px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Left - Brand */}
          <div className="text-center md:text-left">
            <a href="#home" className="text-xl font-bold text-white hover:text-indigo-400 transition-colors flex items-center gap-0.5">
              Divyanshu Chauhan<span className="text-indigo-400 font-bold">.</span>
            </a>
            <p className="text-gray-400 text-sm mt-1">Full Stack Engineer</p>
          </div>

          {/* Center - Navigation Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            {footerLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-gray-400 hover:text-indigo-400 transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Right - Social Links */}
          <div className="flex gap-3">
            {[
              { icon: <FaInstagram />, href: "https://www.instagram.com/chauhan_divyanshu_000_/", color: "hover:text-indigo-400 hover:border-indigo-400/50" },
              { icon: <CiLinkedin />, href: "https://www.linkedin.com/in/divyanshu-chauhan-bb08a3291/", color: "hover:text-sky-400 hover:border-sky-400/50" },
              { icon: <FaGithub />, href: "https://github.com/Divyanshu-chauhan000", color: "hover:text-white hover:border-white/50" },
            ].map((s, i) => (
              <motion.a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.1 }}
                className={`w-9 h-9 flex items-center justify-center rounded-lg bg-[#0e1322] border border-gray-800 text-gray-400 ${s.color} transition-all duration-300`}
              >
                {s.icon}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Bottom - Copyright */}
        <div className="mt-8 pt-6 border-t border-gray-800 text-center">
          <p className="text-gray-500 text-xs sm:text-sm">
            © {currentYear} Divyanshu Chauhan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
