import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { name: "Home", to: "/" },
  { name: "About", to: "/about" },
  { name: "Skills", to: "/skills" },
  { name: "Projects", to: "/projects" },
  { name: "Contact", to: "/contact" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Animated active indicator (pill)
  const ActiveLink = ({ to, children }) => {
    const isActive = location.pathname === to;
    return (
      <NavLink 
        to={to} 
        className="relative px-5 py-2 text-[13px] font-medium transition-colors z-10"
      >
        {({ isActive: active }) => (
          <>
            <span className={`relative z-20 ${active ? "text-white" : "text-gray-400 hover:text-gray-200"}`}>
              {children}
            </span>
            {active && (
              <motion.div 
                layoutId="nav-pill"
                className="absolute inset-0 bg-indigo-500/20 border border-indigo-500/30 rounded-full z-10"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
          </>
        )}
      </NavLink>
    );
  };

  return (
    <div className="fixed top-0 left-0 w-full z-50 flex justify-center pt-4 md:pt-6 px-4 pointer-events-none">
      {/* Floating Navbar Container */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className={`pointer-events-auto flex items-center justify-between px-4 md:px-6 h-[60px] md:h-[64px] rounded-full transition-all duration-300 w-full max-w-5xl ${
          isScrolled 
            ? "bg-[#06080e]/80 backdrop-blur-xl border border-indigo-500/20 shadow-[0_8px_32px_rgba(0,0,0,0.4)] shadow-indigo-500/10" 
            : "bg-[#06080e]/50 backdrop-blur-md border border-gray-800/50"
        }`}
      >
        {/* Logo */}
        <NavLink to="/" className="text-lg font-extrabold text-white tracking-tight flex items-center gap-0.5 z-20">
          Divyanshu<span className="text-indigo-500 font-black">.</span>
        </NavLink>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center bg-[#0a0f1c]/50 p-1 rounded-full border border-gray-800/50">
          {navItems.map((item) => (
            <ActiveLink key={item.name} to={item.to}>
              {item.name}
            </ActiveLink>
          ))}
        </div>

        {/* Action Button & Mobile Toggle */}
        <div className="flex items-center gap-3 z-20">
          <NavLink to="/resume" className="hidden sm:block">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-5 py-2 text-[13px] font-semibold text-white bg-gradient-to-r from-indigo-500 to-sky-500 rounded-full hover:shadow-lg hover:shadow-indigo-500/25 transition-all"
            >
              Resume
            </motion.button>
          </NavLink>

          <button 
            className="md:hidden text-gray-300 p-2 hover:text-indigo-400 transition bg-gray-800/40 rounded-full border border-gray-700/50" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <HiX size={20}/> : <HiMenu size={20}/>}
          </button>
        </div>
      </motion.nav>

      {/* Fullscreen Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            className="fixed inset-0 z-40 bg-[#06080e]/95 backdrop-blur-2xl md:hidden pointer-events-auto flex flex-col items-center justify-center"
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.3 }}
          >
            <div className="absolute top-6 right-6">
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="p-3 text-gray-400 hover:text-white bg-gray-800/40 rounded-full border border-gray-700/50"
              >
                <HiX size={24} />
              </button>
            </div>

            <motion.div 
              className="flex flex-col items-center gap-6"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300, delay: 0.1 }}
            >
              {navItems.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.05 }}
                >
                  <NavLink 
                    to={item.to} 
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) => 
                      `text-3xl font-bold tracking-tight transition-colors ${
                        isActive ? "text-indigo-400" : "text-gray-300 hover:text-white"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-4"
              >
                <NavLink to="/resume" onClick={() => setIsMenuOpen(false)}>
                  <button className="px-8 py-3 text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-sky-500 rounded-full shadow-lg shadow-indigo-500/25">
                    Download Resume
                  </button>
                </NavLink>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
