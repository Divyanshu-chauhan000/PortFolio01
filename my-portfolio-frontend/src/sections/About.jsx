import React from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

const skills = ["JavaScript", "React.js", "Node.js", "MongoDB", "Express.js", "REST APIs", "Git & GitHub", "React Native"];

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const About = () => {
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-5 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">

          {/* Left - Text */}
          <motion.div 
            className="text-center md:text-left"
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <motion.p variants={item} className="text-cyan-400 text-sm font-medium mb-3">About Me</motion.p>
            
            <motion.h2 variants={item} className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-100 mb-6">
              Full Stack <span className="text-cyan-400">Developer</span>
            </motion.h2>

            <motion.p variants={item} className="text-gray-400 mb-5 leading-relaxed text-[14px] md:text-base">
              I'm a Full Stack Developer who builds complete web applications — from responsive frontends to scalable backends, databases, and deployment. I specialize in the MERN stack (MongoDB, Express.js, React, Node.js) along with React Native for cross-platform mobile apps.
            </motion.p>

            <motion.p variants={item} className="text-gray-400 mb-8 leading-relaxed text-[14px] md:text-base">
              I focus on writing clean, maintainable code, designing RESTful APIs, implementing authentication, and creating seamless user experiences. I enjoy turning ideas into production-ready products that solve real problems.
            </motion.p>

            <motion.div variants={item} className='flex flex-col sm:flex-row gap-3 justify-center md:justify-start'>
              <a href="/resume"
                className="px-6 py-3 rounded-lg bg-cyan-500 text-black font-medium hover:bg-cyan-400 active:scale-[0.985] transition text-[14px] text-center">
                Download Resume
              </a>
              <NavLink to="/projects">
                <button className="px-6 py-3 rounded-lg border border-gray-600 text-gray-300 font-medium hover:bg-gray-900 hover:border-gray-500 active:scale-[0.985] transition text-[14px]">
                  View Projects
                </button>
              </NavLink>
            </motion.div>
          </motion.div>

          {/* Right - Skills Grid (static) */}
          <motion.div 
            className="grid grid-cols-2 gap-3"
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
          >
            {skills.map((skill, index) => (
              <motion.div 
                key={index}
                variants={item}
                whileHover={{ scale: 1.02, borderColor: "rgba(103,232,249,0.35)" }}
                className="p-4 md:p-5 rounded-xl bg-gray-900/80 border border-gray-800 hover:border-cyan-500/30 transition-all text-center md:text-left active:scale-[0.985]"
              >
                <div className="text-gray-200 font-medium text-[14px] md:text-base">{skill}</div>
                <div className="h-0.5 w-8 bg-gradient-to-r from-cyan-500 to-blue-500 rounded mt-2 mx-auto md:mx-0" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
