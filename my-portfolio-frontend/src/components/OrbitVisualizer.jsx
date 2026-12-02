import React, { useState } from "react";
import { motion } from "framer-motion";
import { IoLogoJavascript } from "react-icons/io";
import { FaNodeJs, FaReact, FaGithub, FaPython } from "react-icons/fa";
import { SiMongodb, SiTailwindcss, SiCplusplus, SiExpress, SiMysql } from "react-icons/si";
import { BsCpuFill } from "react-icons/bs";

// 3 Orbiting Rings with Tech Satellites
const orbits = [
  {
    radius: 95,
    speed: 25,
    items: [
      { name: "React.js", icon: <FaReact />, color: "text-sky-400", bg: "bg-sky-500/15 border-sky-500/30" },
      { name: "Node.js", icon: <FaNodeJs />, color: "text-emerald-400", bg: "bg-emerald-500/15 border-emerald-500/30" },
      { name: "JavaScript", icon: <IoLogoJavascript />, color: "text-yellow-400", bg: "bg-yellow-500/15 border-yellow-500/30" },
    ],
  },
  {
    radius: 155,
    speed: 38,
    reverse: true,
    items: [
      { name: "MongoDB", icon: <SiMongodb />, color: "text-emerald-500", bg: "bg-emerald-500/15 border-emerald-500/30" },
      { name: "MySQL", icon: <SiMysql />, color: "text-blue-400", bg: "bg-blue-500/15 border-blue-500/30" },
      { name: "Express.js", icon: <SiExpress />, color: "text-gray-200", bg: "bg-gray-700/20 border-gray-600/40" },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "text-sky-400", bg: "bg-sky-500/15 border-sky-500/30" },
    ],
  },
  {
    radius: 215,
    speed: 52,
    items: [
      { name: "C / C++", icon: <SiCplusplus />, color: "text-blue-400", bg: "bg-blue-500/15 border-blue-500/30" },
      { name: "Python", icon: <FaPython />, color: "text-yellow-400", bg: "bg-yellow-500/15 border-yellow-500/30" },
      { name: "Git & GitHub", icon: <FaGithub />, color: "text-gray-100", bg: "bg-gray-700/20 border-gray-600/40" },
    ],
  },
];

const OrbitVisualizer = () => {
  const [hoveredTech, setHoveredTech] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="relative w-full aspect-square max-w-[480px] mx-auto flex items-center justify-center select-none">
      
      {/* Central Core: Divyanshu Engine */}
      <motion.div
        whileHover={{ scale: 1.08 }}
        className="theme-neutral-gradient relative z-20 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-indigo-500/25 via-[#0e1322] to-sky-500/20 border-2 border-indigo-400/50 p-2 shadow-[0_0_40px_rgba(99,102,241,0.25)] flex flex-col items-center justify-center cursor-pointer text-center"
      >
        <BsCpuFill className="text-2xl text-indigo-400 mb-1 animate-pulse" />
        <span className="text-[11px] font-bold text-gray-100 tracking-wider uppercase font-mono">
          FullStack
        </span>
        <span className="text-[9px] text-sky-400 font-semibold font-mono">
          Engine
        </span>
      </motion.div>

      {/* Orbit Rings and Satellites */}
      {orbits.map((orbit, orbitIdx) => {
        const itemCount = orbit.items.length;
        return (
          <div
            key={orbitIdx}
            className="absolute rounded-full border border-dashed border-indigo-500/20 pointer-events-none flex items-center justify-center"
            style={{
              width: orbit.radius * 2,
              height: orbit.radius * 2,
            }}
          >
            {/* Animated Rotating Container for Satellites */}
            <motion.div
              animate={{ rotate: orbit.reverse ? -360 : 360 }}
              transition={{
                duration: orbit.speed,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                width: "100%",
                height: "100%",
                pointerEvents: "auto",
                animationPlayState: isPaused ? "paused" : "running",
              }}
              className="relative"
            >
              {orbit.items.map((item, itemIdx) => {
                const angle = (360 / itemCount) * itemIdx;
                // Calculate position on the circle circumference
                const rad = (angle * Math.PI) / 180;
                const x = orbit.radius + orbit.radius * Math.cos(rad) - 20;
                const y = orbit.radius + orbit.radius * Math.sin(rad) - 20;

                return (
                  <motion.div
                    key={item.name}
                    style={{
                      position: "absolute",
                      left: x,
                      top: y,
                    }}
                    onMouseEnter={() => {
                      setHoveredTech(item.name);
                      setIsPaused(true);
                    }}
                    onMouseLeave={() => {
                      setHoveredTech(null);
                      setIsPaused(false);
                    }}
                    whileHover={{ scale: 1.25 }}
                    className={`theme-brand-color w-10 h-10 rounded-full ${item.bg} border backdrop-blur-md flex items-center justify-center text-xl ${item.color} shadow-lg cursor-pointer transition-transform duration-200`}
                  >
                    {/* Counter-rotate icon so it stays upright */}
                    <motion.div
                      animate={{ rotate: orbit.reverse ? 360 : -360 }}
                      transition={{
                        duration: orbit.speed,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    >
                      {item.icon}
                    </motion.div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        );
      })}

      {/* Floating Hover Tooltip Tag */}
      {hoveredTech && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0 }}
          className="absolute bottom-4 z-30 px-4 py-1.5 rounded-full bg-[#0e1424] border border-indigo-400 text-indigo-300 text-xs font-semibold font-mono shadow-2xl shadow-indigo-500/20 pointer-events-none"
        >
          {hoveredTech}
        </motion.div>
      )}
    </div>
  );
};

export default OrbitVisualizer;
