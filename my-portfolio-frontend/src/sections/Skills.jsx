import React from "react";
import { IoLogoJavascript } from "react-icons/io";
import { FaNodeJs, FaReact, FaGithub } from "react-icons/fa";
import { SiMongodb, SiTailwindcss } from "react-icons/si";
import { SiCplusplus } from "react-icons/si";
import { FaPython, FaServer, FaCloud } from "react-icons/fa";
import { BsDatabaseCheck, BsShieldLock } from "react-icons/bs";
import { motion } from "framer-motion";

const skills = [
  // Frontend
  { tech: "JavaScript", icon: <IoLogoJavascript />, color: "text-yellow-400" },
  { tech: "React.js", icon: <FaReact />, color: "text-cyan-400" },
  { tech: "Tailwind CSS", icon: <SiTailwindcss />, color: "text-sky-400" },
  
  // Backend
  { tech: "Node.js", icon: <FaNodeJs />, color: "text-green-500" },
  { tech: "Express.js", icon: <FaServer />, color: "text-gray-300" },
  
  // Database
  { tech: "MongoDB", icon: <SiMongodb />, color: "text-green-500" },
  
  // Full Stack Extras
  { tech: "REST APIs", icon: <BsDatabaseCheck />, color: "text-emerald-400" },
  { tech: "Authentication", icon: <BsShieldLock />, color: "text-violet-400" },
  
  // Tools & Deployment
  { tech: "Git & GitHub", icon: <FaGithub />, color: "text-gray-300" },
  { tech: "Vercel / Render", icon: <FaCloud />, color: "text-white" },
  
  // Languages
  { tech: "C / C++", icon: <SiCplusplus />, color: "text-blue-500" },
  { tech: "Python", icon: <FaPython />, color: "text-yellow-400" },
];

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const card = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { duration: 0.45, ease: [0.25, 0.1, 0.25, 1] } 
  },
};

const Skills = () => {
  return (
    <section id="skills" className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-5 md:px-6">
        {/* Heading */}
        <div className="text-center mb-10 md:mb-14">
          <motion.h2 
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-gray-100 mb-3"
          >
            Tech Stack
          </motion.h2>
          <p className="text-gray-500 text-[14px] md:text-base">Technologies I use to build full-stack applications</p>
        </div>

        {/* Skills Grid - Staggered entrance + modern hover */}
        <motion.div 
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {skills.map((skill, index) => (
            <motion.div 
              key={index}
              variants={card}
              whileHover={{ 
                y: -6, 
                scale: 1.015,
                borderColor: "rgba(103, 232, 249, 0.4)",
                transition: { duration: 0.2 } 
              }}
              className="group bg-gray-900/80 backdrop-blur-sm border border-gray-800 rounded-xl py-6 px-4 flex flex-col items-center gap-3 hover:border-cyan-500/40 transition-all duration-300 cursor-default shadow-lg shadow-black/20"
            >
              <span className={`text-3xl md:text-4xl ${skill.color} group-hover:scale-110 transition-transform duration-300`}>
                {skill.icon}
              </span>
              <span className="text-gray-300 text-[13px] md:text-[14px] font-medium tracking-wide">
                {skill.tech}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
