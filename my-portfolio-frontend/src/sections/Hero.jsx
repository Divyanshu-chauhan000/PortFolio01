import React, { useState } from 'react'
import myPic from '../assets/images/myPic.jpeg'
import { NavLink } from "react-router-dom";
import { FaInstagram } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";
import { FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } 
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] } 
  },
};

const socialVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.7 + i * 0.08, duration: 0.4 },
  }),
};

const Hero = () => {
  // Mouse reactive movement for profile (cursor move = website movement)
  const [profileOffset, setProfileOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Subtle movement (max ~12px) - profile reacts to cursor
    const offsetX = ((e.clientX - centerX) / rect.width) * 18;
    const offsetY = ((e.clientY - centerY) / rect.height) * 14;

    setProfileOffset({ 
      x: Math.max(Math.min(offsetX, 18), -18), 
      y: Math.max(Math.min(offsetY, 14), -14) 
    });
  };

  const handleMouseLeave = () => {
    // Smoothly return to center when cursor leaves the area
    setProfileOffset({ x: 0, y: 0 });
  };
  return (
    <section id='home' className='min-h-screen pt-[70px] text-white flex items-center relative overflow-hidden'>

      <div className='max-w-6xl mx-auto px-4 sm:px-6 w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center py-8 md:py-0 relative z-10'>
        {/* Left-side content */}
        <motion.div 
          className='text-center md:text-left order-2 md:order-1'
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p 
            variants={itemVariants} 
            className='text-sm text-gray-400 mb-3'
          >
            Hi, I'm
          </motion.p>

          <motion.h1 
            variants={itemVariants} 
            className='text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-100 mb-2'
          >
            Divyanshu <span className='bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent'>Chauhan</span>
          </motion.h1>

          <motion.p 
            variants={itemVariants} 
            className='text-xl sm:text-2xl md:text-3xl text-gray-300 font-medium mb-6'
          >
            Full Stack Developer
          </motion.p>

          <motion.p 
            variants={itemVariants} 
            className='text-gray-400 mb-8 max-w-lg mx-auto md:mx-0 text-sm sm:text-base leading-relaxed'
          >
            I build complete web applications from beautiful user interfaces to robust backend systems and databases. 
            Passionate about clean architecture, scalable APIs, and delivering end-to-end digital solutions.
          </motion.p>

          {/* Buttons */}
          <motion.div 
            variants={itemVariants}
            className='flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start'
          >
            <NavLink to="/projects">
              <motion.button 
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.985 }}
                className='px-6 sm:px-8 py-3 rounded-xl bg-[#020617] border border-gray-700 text-gray-200 font-medium shadow-lg hover:shadow-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300 text-sm sm:text-base'
              >
                View Projects
              </motion.button>
            </NavLink>
            <NavLink to="/contact">
              <motion.button 
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.985 }}
                className='px-6 sm:px-8 py-3 rounded-xl border border-gray-700 text-gray-300 font-medium hover:bg-gray-800 hover:text-white transition-all duration-300 text-sm sm:text-base'
              >
                Contact Me
              </motion.button>
            </NavLink>
          </motion.div>

          {/* Social media icons */}
          <div className='flex gap-4 mt-8 text-lg justify-center md:justify-start'>
            {[
              { icon: <FaInstagram />, href: "https://www.instagram.com/chauhan_divyanshu_000_/", hover: "hover:text-pink-400 hover:border-pink-400/50" },
              { icon: <CiLinkedin />, href: "https://www.linkedin.com/in/divyanshu-chauhan-bb08a3291/", hover: "hover:text-blue-400 hover:border-blue-400/50" },
              { icon: <FaGithub />, href: "https://github.com/Divyanshu-chauhan000", hover: "hover:text-white hover:border-white/50" },
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target='_blank'
                rel='noopener noreferrer'
                custom={index}
                variants={socialVariants}
                initial="hidden"
                animate="visible"
                whileHover={{ y: -3, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 border border-gray-700 text-gray-400 ${social.hover} transition-all duration-300`}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Right-side container - Profile with expanding rings + cursor reactive movement */}
        <div 
          className='flex justify-center relative order-1 md:order-2'
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div 
            className="relative flex items-center justify-center"
            style={{
              transform: `translate(${profileOffset.x}px, ${profileOffset.y}px)`,
              transition: 'transform 0.1s ease-out',
            }}
          >
            {/* Expanding rings - light colors (reverted) with scale animation */}
            <motion.div
              className="absolute rounded-full border-2 border-cyan-400/35 pointer-events-none"
              style={{ width: 340, height: 340 }}
              animate={{ 
                scale: [1, 2.15], 
                opacity: [0.5, 0] 
              }}
              transition={{ 
                duration: 3.1, 
                repeat: Infinity, 
                ease: "easeOut" 
              }}
            />
            <motion.div
              className="absolute rounded-full border-2 border-cyan-400/25 pointer-events-none shadow-[0_0_30px_rgba(103,232,249,0.15)]"
              style={{ width: 400, height: 400 }}
              animate={{ 
                scale: [1, 2.35], 
                opacity: [0.38, 0] 
              }}
              transition={{ 
                duration: 3.7, 
                repeat: Infinity, 
                delay: 0.75, 
                ease: "easeOut" 
              }}
            />
            <motion.div
              className="absolute rounded-full border border-cyan-300/20 pointer-events-none"
              style={{ width: 470, height: 470 }}
              animate={{ 
                scale: [1, 2.6], 
                opacity: [0.3, 0] 
              }}
              transition={{ 
                duration: 4.3, 
                repeat: Infinity, 
                delay: 1.55, 
                ease: "easeOut" 
              }}
            />

            {/* Main profile container */}
            <motion.div 
              className='relative z-10 w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 p-1 shadow-2xl shadow-cyan-500/10'
              variants={imageVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 180, damping: 22 }}
            >
              {/* Subtle continuous breathing on the photo itself */}
              <motion.div
                className="w-full h-full rounded-full overflow-hidden"
                animate={{ scale: [1, 1.012, 1] }}
                transition={{ 
                  duration: 5.5, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
              >
                <img 
                  className='w-full h-full rounded-full object-cover' 
                  src={myPic} 
                  alt="Divyanshu profile" 
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Subtle scroll indicator - modern touch */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1 text-gray-500 text-xs tracking-[2px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        SCROLL TO EXPLORE
        <motion.div 
          className="w-px h-8 bg-gradient-to-b from-gray-600 to-transparent"
          animate={{ height: [24, 40, 24] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
      </motion.div>
    </section>
  )
}

export default Hero
