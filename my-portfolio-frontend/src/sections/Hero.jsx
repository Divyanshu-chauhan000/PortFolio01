import React, { useState } from "react";
import myPic from "../assets/images/myPic.jpeg";
import { NavLink } from "react-router-dom";
import { FaInstagram, FaGithub, FaBolt, FaArrowRight, FaShieldAlt } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } 
  },
};

const Hero = () => {
  const [profileOffset, setProfileOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const offsetX = ((e.clientX - centerX) / rect.width) * 14;
    const offsetY = ((e.clientY - centerY) / rect.height) * 10;

    setProfileOffset({ 
      x: Math.max(Math.min(offsetX, 14), -14), 
      y: Math.max(Math.min(offsetY, 10), -10) 
    });
  };

  const handleMouseLeave = () => {
    setProfileOffset({ x: 0, y: 0 });
  };

  return (
    <section id="home" className="relative min-h-[92vh] pt-32 pb-20 md:pt-40 md:pb-28 flex items-center overflow-hidden">
      
      {/* Executive Aurora Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[550px] bg-gradient-to-tr from-indigo-600/15 via-sky-500/10 to-transparent rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute top-1/2 -left-20 w-[400px] h-[400px] bg-emerald-500/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-5 md:px-8 w-full relative z-10">
        
        {/* Spacious 2-Column Grid with balanced breathing room */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column (7 cols): Clean Bio & Executive CTAs */}
          <motion.div 
            className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Minimalist Live Status Pill */}
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0d121f]/90 border border-indigo-500/25 text-xs font-mono mb-6 shadow-md"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-gray-200 font-medium">Available for Hire & Contract</span>
              <span className="text-gray-600">•</span>
              <span className="text-gray-400">India (IST)</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1 
              variants={itemVariants} 
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-4 leading-[1.15]"
            >
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-sky-300 to-emerald-300 bg-clip-text text-transparent">
                Divyanshu Chauhan
              </span>
            </motion.h1>

            {/* Subheading Title */}
            <motion.p 
              variants={itemVariants} 
              className="text-xl sm:text-2xl text-gray-300 font-medium mb-6"
            >
              Full Stack Engineer & Mobile App Architect
            </motion.p>

            {/* Clean, readable bio */}
            <motion.p 
              variants={itemVariants} 
              className="text-gray-400 mb-9 max-w-xl mx-auto lg:mx-0 text-base leading-relaxed"
            >
              I build scalable, modern web applications and native mobile apps with the MERN stack and React Native. 
              Focused on clean code, responsive user experiences, and enterprise-ready backend architecture.
            </motion.p>

            {/* Action Buttons */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10"
            >
              <NavLink to="/projects">
                <motion.button 
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.985 }}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 to-sky-500 text-white font-semibold shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:from-indigo-400 hover:to-sky-400 transition-all duration-300 flex items-center justify-center gap-2.5 text-sm sm:text-base"
                >
                  View Featured Projects <FaArrowRight className="text-xs" />
                </motion.button>
              </NavLink>
              <NavLink to="/contact">
                <motion.button 
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.985 }}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#0e1322]/80 border border-gray-700/80 text-gray-200 font-semibold hover:bg-gray-800/60 hover:border-indigo-400/50 hover:text-white transition-all duration-300 text-sm sm:text-base"
                >
                  Contact Me
                </motion.button>
              </NavLink>
            </motion.div>

            {/* Social Icons */}
            <motion.div 
              variants={itemVariants}
              className="flex items-center gap-3 justify-center lg:justify-start text-lg"
            >
              <span className="text-xs uppercase font-mono tracking-widest text-gray-500 mr-2">Connect:</span>
              {[
                { icon: <FaInstagram />, href: "https://www.instagram.com/chauhan_divyanshu_000_/", name: "Instagram" },
                { icon: <CiLinkedin />, href: "https://www.linkedin.com/in/divyanshu-chauhan-bb08a3291/", name: "LinkedIn" },
                { icon: <FaGithub />, href: "https://github.com/Divyanshu-chauhan000", name: "GitHub" },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#0e1322] border border-gray-800 text-gray-400 hover:text-indigo-400 hover:border-indigo-500/40 transition-all duration-200"
                  title={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column (5 cols): Spacious Glowing Avatar Showcase */}
          <div 
            className="lg:col-span-5 flex justify-center relative order-1 lg:order-2 py-4"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div 
              className="relative flex items-center justify-center"
              style={{
                transform: `translate(${profileOffset.x}px, ${profileOffset.y}px)`,
                transition: 'transform 0.15s ease-out',
              }}
            >
              {/* Soft Pulsing Ambient Rings */}
              <motion.div
                className="absolute rounded-full border border-indigo-500/25 pointer-events-none"
                style={{ width: 330, height: 330 }}
                animate={{ scale: [1, 2.05], opacity: [0.35, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeOut" }}
              />
              <motion.div
                className="absolute rounded-full border border-sky-500/15 pointer-events-none"
                style={{ width: 400, height: 400 }}
                animate={{ scale: [1, 2.25], opacity: [0.25, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, delay: 0.9, ease: "easeOut" }}
              />

              {/* Main Avatar Showcase */}
              <motion.div 
                className="relative z-10 w-60 h-60 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-indigo-500/20 via-[#0d121f] to-sky-500/20 border-2 border-indigo-500/40 p-2.5 shadow-2xl shadow-indigo-500/20"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-full h-full rounded-full overflow-hidden">
                  <img 
                    className="w-full h-full rounded-full object-cover" 
                    src={myPic} 
                    alt="Divyanshu profile" 
                  />
                </div>
              </motion.div>

              {/* Floating Stat Pill 1: Top Left */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-3 -left-6 sm:-left-10 z-20 px-4 py-2 rounded-xl bg-[#0e1424]/95 border border-indigo-500/30 backdrop-blur-md flex items-center gap-2.5 shadow-xl shadow-black/50"
              >
                <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400 text-sm">
                  <FaBolt />
                </div>
                <div>
                  <div className="text-xs font-bold text-white font-mono">10+ Projects</div>
                  <div className="text-[10px] text-gray-400">Production Ready</div>
                </div>
              </motion.div>

              {/* Floating Stat Pill 2: Bottom Right */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-3 -right-4 sm:-right-8 z-20 px-4 py-2 rounded-xl bg-[#0e1424]/95 border border-sky-500/30 backdrop-blur-md flex items-center gap-2.5 shadow-xl shadow-black/50"
              >
                <div className="w-8 h-8 rounded-lg bg-sky-500/20 flex items-center justify-center text-sky-400 text-sm">
                  <FaShieldAlt />
                </div>
                <div>
                  <div className="text-xs font-bold text-white font-mono">Full Stack</div>
                  <div className="text-[10px] text-gray-400">MERN & Native</div>
                </div>
              </motion.div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;
