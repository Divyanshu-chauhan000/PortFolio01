import React, { useState } from "react";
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
  const location = useLocation();

  // Animated underline for active nav item (desktop)
  const ActiveLink = ({ to, children }) => {
    const isActive = location.pathname === to;
    return (
      <NavLink 
        to={to} 
        className={({ isActive: active }) => 
          `relative px-4 py-2 text-[14px] font-medium transition-colors ${
            active ? "text-cyan-400" : "text-gray-400 hover:text-white"
          }`
        }
      >
        {({ isActive }) => (
          <>
            {children}
            {isActive && (
              <motion.div 
                layoutId="active-nav-underline"
                className="absolute left-4 right-4 -bottom-px h-[1px] bg-gradient-to-r from-cyan-400 to-blue-500"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
          </>
        )}
      </NavLink>
    );
  };

  return (
    <div>
      <nav className="fixed top-0 left-0 w-full h-[60px] bg-black/95 backdrop-blur-md border-b border-gray-800 z-50">
        <div className="max-w-6xl mx-auto px-5 md:px-6 h-full flex items-center justify-between">

          {/* Logo */}
          <NavLink to="/" className="text-lg font-bold text-white tracking-tight">
            Divyanshu<span className="text-cyan-400">.</span>
          </NavLink>

          {/* Desktop Nav - with animated active indicator */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <ActiveLink key={item.name} to={item.to}>
                {item.name}
              </ActiveLink>
            ))}
          </div>

          {/* Resume Button */}
          <NavLink to="/resume" className="hidden sm:block">
            <motion.button 
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.985 }}
              className="px-4 py-2 text-[13px] font-medium text-gray-300 border border-gray-700 rounded hover:border-gray-500 transition"
            >
              Resume
            </motion.button>
          </NavLink>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-gray-400 p-2 active:text-white" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <HiX size={24}/> : <HiMenu size={24}/>}
          </button>
        </div>
      </nav>

      {/* Animated Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            className="fixed inset-0 z-40 bg-black/95 md:hidden pt-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsMenuOpen(false)}
          >
            <motion.div 
              className="flex flex-col items-center justify-center h-full gap-2"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 10, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
            >
              {navItems.map((item, idx) => (
                <NavLink 
                  key={item.name} 
                  to={item.to} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-gray-300 hover:text-cyan-400 active:text-cyan-300 transition text-xl py-2.5 px-8"
                >
                  {item.name}
                </NavLink>
              ))}
              <NavLink to="/resume" onClick={() => setIsMenuOpen(false)}>
                <button className="mt-6 px-8 py-2.5 text-sm font-medium text-gray-300 border border-gray-700 rounded-full hover:border-gray-500 active:bg-gray-900 transition">
                  Resume
                </button>
              </NavLink>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
