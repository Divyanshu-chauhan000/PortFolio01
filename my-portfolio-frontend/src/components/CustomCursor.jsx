import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  // Detect touch devices (hide custom cursor on mobile)
  useEffect(() => {
    const checkTouch = () => {
      setIsTouchDevice(
        'ontouchstart' in window || 
        navigator.maxTouchPoints > 0
      );
    };
    checkTouch();
  }, []);

  // Track mouse position
  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', updateMousePosition);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
    };
  }, []);

  // Detect hover on interactive elements (links, buttons, etc.)
  useEffect(() => {
    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.getAttribute('role') === 'button' ||
        target.classList.contains('cursor-interactive')
      ) {
        setIsHovering(true);
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.getAttribute('role') === 'button' ||
        target.classList.contains('cursor-interactive')
      ) {
        setIsHovering(false);
      }
    };

    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    return () => {
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  // Hide default cursor (only on non-touch)
  useEffect(() => {
    if (!isTouchDevice) {
      document.body.style.cursor = 'none';
    }
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [isTouchDevice]);

  if (isTouchDevice) return null; // Don't render custom cursor on mobile/touch

  // Main cursor position (arrow-like point)
  const mainX = mousePosition.x;
  const mainY = mousePosition.y;

  // Bubble follows with a slight lag + positioned a bit below the main cursor (arrow niche bubble)
  const bubbleOffsetY = 18; // bubble is below the arrow point

  return (
    <>
      {/* Main cursor - stylized arrow / pointer */}
      <motion.div
        className="fixed top-0 left-0 z-[99999] pointer-events-none mix-blend-difference"
        style={{
          x: mainX - 6,
          y: mainY - 6,
        }}
        animate={{
          scale: isHovering ? 1.4 : 1,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
      >
        {/* Arrow shape (small modern pointer) */}
        <div className="relative w-[13px] h-[13px]">
          {/* Vertical line (arrow stem) */}
          <div className="absolute left-1/2 top-0 w-[1.5px] h-[11px] -translate-x-1/2 bg-white rounded-full" />
          {/* Arrow head (small triangle) */}
          <div className="absolute left-1/2 top-[1px] w-0 h-0 -translate-x-1/2 
            border-l-[4px] border-l-transparent 
            border-r-[4px] border-r-transparent 
            border-b-[5px] border-b-white" />
          {/* Small accent dot at tip */}
          <div className="absolute left-1/2 top-[8px] w-[3px] h-[3px] -translate-x-1/2 bg-indigo-400 rounded-full" />
        </div>
      </motion.div>

      {/* Bubble - small circle positioned below the arrow (follows with spring lag) */}
      <motion.div
        className="fixed top-0 left-0 z-[99998] pointer-events-none"
        style={{
          x: mainX - 7,
          y: mainY + bubbleOffsetY - 7,
        }}
        animate={{
          x: mainX - 7,
          y: mainY + bubbleOffsetY - 7,
          scale: isHovering ? 1.8 : 1,
          opacity: isHovering ? 0.85 : 0.65,
        }}
        transition={{
          type: 'spring',
          stiffness: 120,
          damping: 18,
          mass: 0.6,
        }}
      >
        {/* The bubble */}
        <div 
          className={`w-[14px] h-[14px] rounded-full border transition-colors duration-200
            ${isHovering 
              ? 'border-indigo-400 bg-indigo-400/15' 
              : 'border-indigo-400/70 bg-transparent'
            }`}
        />
        {/* Inner subtle dot in bubble */}
        <div className="absolute top-1/2 left-1/2 w-[4px] h-[4px] -translate-x-1/2 -translate-y-1/2 bg-indigo-400/90 rounded-full" />
      </motion.div>

      {/* Optional: small trailing ring for extra modern feel (very subtle) */}
      <motion.div
        className="fixed top-0 left-0 z-[99997] pointer-events-none rounded-full border border-indigo-500/20"
        style={{
          x: mainX - 18,
          y: mainY - 18,
        }}
        animate={{
          x: mainX - 18,
          y: mainY - 18,
          scale: isHovering ? 1.6 : 1,
          opacity: isHovering ? 0.4 : 0.25,
        }}
        transition={{
          type: 'spring',
          stiffness: 80,
          damping: 22,
          mass: 0.8,
        }}
      >
        <div className="w-[36px] h-[36px] rounded-full" />
      </motion.div>
    </>
  );
};

export default CustomCursor;