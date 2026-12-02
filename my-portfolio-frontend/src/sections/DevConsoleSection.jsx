import React from "react";
import { motion } from "framer-motion";
import { FaTerminal, FaCode, FaLaptopCode } from "react-icons/fa";
import TerminalWidget from "../components/TerminalWidget";
import SpotlightCard from "../components/SpotlightCard";

const DevConsoleSection = () => {
  return (
    <section className="py-12 md:py-16 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-5 md:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-8">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono mb-3"
          >
            <FaTerminal className="text-xs" /> DEVELOPER PROFILE
          </motion.div>
          <motion.h3 
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold text-white tracking-tight"
          >
            Development Stack
          </motion.h3>
          <p className="text-gray-400 text-sm mt-2 max-w-md mx-auto">
            Tools and frameworks I use across web and mobile projects.
          </p>
        </div>

        {/* Console Container with Bento details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Main Terminal (8 cols) */}
          <div className="lg:col-span-8">
            <TerminalWidget />
          </div>

          {/* Side Info Cards (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <SpotlightCard className="p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-lg bg-indigo-500/15 flex items-center justify-center text-indigo-400">
                  <FaCode />
                </div>
                <h4 className="text-sm font-semibold text-white">Full-Stack MERN</h4>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Clean separation of concerns with React/Next frontend, Express middleware, and MongoDB schemas.
              </p>
            </SpotlightCard>

            <SpotlightCard className="p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-lg bg-sky-500/15 flex items-center justify-center text-sky-400">
                  <FaLaptopCode />
                </div>
                <h4 className="text-sm font-semibold text-white">Deployment</h4>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Projects deployed on Vercel and Render, with APIs secured using JWT.
              </p>
            </SpotlightCard>
          </div>

        </div>

      </div>
    </section>
  );
};

export default DevConsoleSection;
