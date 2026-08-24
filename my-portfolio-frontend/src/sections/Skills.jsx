import React, { useState, useRef, useEffect } from "react";
import { IoLogoJavascript } from "react-icons/io";
import { FaNodeJs, FaReact, FaGithub, FaPython, FaMobileAlt, FaLayerGroup, FaNetworkWired, FaGlobe } from "react-icons/fa";
import { SiMongodb, SiTailwindcss, SiCplusplus, SiPostman, SiExpress, SiJsonwebtokens } from "react-icons/si";
import { BsDatabaseCheck } from "react-icons/bs";
import { motion, AnimatePresence } from "framer-motion";
import SpotlightCard from "../components/SpotlightCard";
import OrbitVisualizer from "../components/OrbitVisualizer";

// Radar Spider-Web Domains (Makdi ka jaala data)
const radarCategories = [
  { label: "Frontend", key: "frontend", value: 92, desc: "React, Tailwind, Responsive UI, State Management" },
  { label: "Backend", key: "backend", value: 88, desc: "Node.js, Express, Middleware, Scalable Services" },
  { label: "Database", key: "database", value: 84, desc: "MongoDB, Data Modeling, Aggregation, Security" },
  { label: "APIs & Auth", key: "api", value: 90, desc: "RESTful APIs, JWT, Endpoint Architecture" },
  { label: "Mobile / Apps", key: "mobile", value: 78, desc: "React Native, Cross-platform App Development" },
  { label: "Core CS & DSA", key: "core", value: 85, desc: "C/C++, Python, Problem Solving, Algorithms" },
];

const allSkills = [
  // Frontend
  { 
    tech: "JavaScript (ES6+)", 
    category: "frontend", 
    icon: <IoLogoJavascript />, 
    color: "text-amber-400", 
    level: "Advanced", 
    pct: 92, 
    badge: "Core" 
  },
  { 
    tech: "React.js", 
    category: "frontend", 
    icon: <FaReact />, 
    color: "text-amber-300", 
    level: "Advanced", 
    pct: 90, 
    badge: "Specialty" 
  },
  { 
    tech: "Tailwind CSS", 
    category: "frontend", 
    icon: <SiTailwindcss />, 
    color: "text-emerald-400", 
    level: "Advanced", 
    pct: 94, 
    badge: "Styling" 
  },
  { 
    tech: "React Native", 
    category: "frontend", 
    icon: <FaMobileAlt />, 
    color: "text-orange-400", 
    level: "Proficient", 
    pct: 78, 
    badge: "Mobile" 
  },
  
  // Backend
  { 
    tech: "Node.js", 
    category: "backend", 
    icon: <FaNodeJs />, 
    color: "text-emerald-500", 
    level: "Advanced", 
    pct: 88, 
    badge: "Runtime" 
  },
  { 
    tech: "Express.js", 
    category: "backend", 
    icon: <SiExpress />, 
    color: "text-amber-200", 
    level: "Advanced", 
    pct: 88, 
    badge: "Framework" 
  },
  { 
    tech: "RESTful APIs", 
    category: "backend", 
    icon: <BsDatabaseCheck />, 
    color: "text-amber-400", 
    level: "Advanced", 
    pct: 90, 
    badge: "Architecture" 
  },
  { 
    tech: "JWT & Auth", 
    category: "backend", 
    icon: <SiJsonwebtokens />, 
    color: "text-amber-500", 
    level: "Proficient", 
    pct: 85, 
    badge: "Security" 
  },

  // Database
  { 
    tech: "MongoDB", 
    category: "database", 
    icon: <SiMongodb />, 
    color: "text-emerald-400", 
    level: "Advanced", 
    pct: 86, 
    badge: "NoSQL" 
  },
  
  // Tools & DevOps
  { 
    tech: "Git & GitHub", 
    category: "tools", 
    icon: <FaGithub />, 
    color: "text-gray-200", 
    level: "Proficient", 
    pct: 88, 
    badge: "Version Control" 
  },
  { 
    tech: "Postman API", 
    category: "tools", 
    icon: <SiPostman />, 
    color: "text-orange-400", 
    level: "Proficient", 
    pct: 85, 
    badge: "Testing" 
  },

  // Languages & Core
  { 
    tech: "C / C++", 
    category: "core", 
    icon: <SiCplusplus />, 
    color: "text-blue-400", 
    level: "Proficient", 
    pct: 84, 
    badge: "DSA & Core" 
  },
  { 
    tech: "Python", 
    category: "core", 
    icon: <FaPython />, 
    color: "text-yellow-400", 
    level: "Intermediate", 
    pct: 75, 
    badge: "Scripting" 
  },
];

const filterTabs = [
  { id: "all", label: "All Skills" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "database", label: "Database" },
  { id: "tools", label: "Tools & DevOps" },
  { id: "core", label: "Core CS" },
];

// Helper: Calculate polygon points for radar chart
const calculateRadarPoints = (categories, cx, cy, radius) => {
  const total = categories.length;
  return categories.map((cat, i) => {
    const angle = (Math.PI * 2 / total) * i - Math.PI / 2;
    const r = (cat.value / 100) * radius;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    return { x, y, angle, label: cat.label, value: cat.value, desc: cat.desc };
  });
};

const calculatePolygonRing = (cx, cy, radius, factor, count) => {
  const points = [];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 / count) * i - Math.PI / 2;
    const r = radius * factor;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    points.push(`${x},${y}`);
  }
  return points.join(" ");
};

const Skills = () => {
  const [visualizerMode, setVisualizerMode] = useState("radar"); // "radar" | "orbit"
  const [activeCategory, setActiveCategory] = useState("all");
  const [hoveredDomain, setHoveredDomain] = useState(null);

  // Radar chart dimensions
  const size = 380;
  const cx = size / 2;
  const cy = size / 2;
  const radius = 130;
  const webRings = [0.25, 0.5, 0.75, 1];

  const radarPoints = calculateRadarPoints(radarCategories, cx, cy, radius);
  const polygonPointsString = radarPoints.map(p => `${p.x},${p.y}`).join(" ");

  const filteredSkills = activeCategory === "all" 
    ? allSkills 
    : allSkills.filter(s => s.category === activeCategory);

  return (
    <section id="skills" className="py-20 md:py-28 relative overflow-hidden">
      {/* Background ambient illumination */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/8 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-5 md:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono mb-4"
          >
            <FaLayerGroup className="text-xs" /> Technical Stack & Mastery
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4"
          >
            Interactive <span className="bg-gradient-to-r from-indigo-400 via-sky-300 to-emerald-300 bg-clip-text text-transparent">Tech Visualizer</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-sm md:text-base max-w-xl mx-auto mb-6"
          >
            Switch between the mathematical Spider-Web Radar matrix and the animated Galaxy Orbit simulation.
          </motion.p>

          {/* Dual-Mode Visualizer Switcher */}
          <div className="inline-flex p-1.5 rounded-2xl bg-[#0e1322] border border-indigo-500/30 shadow-xl shadow-black/50">
            <button
              onClick={() => setVisualizerMode("radar")}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                visualizerMode === "radar"
                  ? "bg-gradient-to-r from-indigo-500 to-sky-500 text-white shadow-md shadow-indigo-500/25"
                  : "text-gray-400 hover:text-gray-200"
              }`}
            >
              <FaNetworkWired /> Spider Radar Matrix
            </button>
            <button
              onClick={() => setVisualizerMode("orbit")}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                visualizerMode === "orbit"
                  ? "bg-gradient-to-r from-indigo-500 to-sky-500 text-white shadow-md shadow-indigo-500/25"
                  : "text-gray-400 hover:text-gray-200"
              }`}
            >
              <FaGlobe /> 3D Galaxy Orbit
            </button>
          </div>
        </div>

        {/* Visualizer Container Card */}
        <SpotlightCard className="mb-16 p-6 md:p-10 shadow-2xl relative overflow-hidden">
          
          <AnimatePresence mode="wait">
            {visualizerMode === "radar" ? (
              /* MODE 1: SPIDER-WEB RADAR GRAPH */
              <motion.div
                key="radar-mode"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center"
              >
                {/* Left: Spider Web Radar Graph ("Makdi ka Jaala") */}
                <div className="lg:col-span-6 flex flex-col items-center justify-center">
                  <div className="text-center mb-2">
                    <span className="text-xs uppercase font-mono tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-md border border-indigo-500/20">
                      Spider Radar Mesh
                    </span>
                    <p className="text-xs text-gray-400 mt-1.5">Hover on any node to view category depth</p>
                  </div>

                  <div className="relative w-full max-w-[380px] aspect-square flex items-center justify-center">
                    <svg 
                      viewBox={`0 0 ${size} ${size}`} 
                      className="w-full h-full drop-shadow-[0_0_25px_rgba(99,102,241,0.2)]"
                    >
                      <defs>
                        <radialGradient id="spiderGlow2" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
                          <stop offset="60%" stopColor="#38bdf8" stopOpacity="0.18" />
                          <stop offset="100%" stopColor="#10b981" stopOpacity="0.05" />
                        </radialGradient>
                        <linearGradient id="spiderBorder2" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#818cf8" />
                          <stop offset="50%" stopColor="#38bdf8" />
                          <stop offset="100%" stopColor="#34d399" />
                        </linearGradient>
                      </defs>

                      {/* Concentric Spider Web Rings */}
                      {webRings.map((factor, idx) => (
                        <polygon
                          key={idx}
                          points={calculatePolygonRing(cx, cy, radius, factor, radarCategories.length)}
                          fill="none"
                          stroke={idx === webRings.length - 1 ? "rgba(99, 102, 241, 0.35)" : "rgba(255, 255, 255, 0.08)"}
                          strokeWidth={idx === webRings.length - 1 ? "1.5" : "1"}
                          strokeDasharray={idx === webRings.length - 1 ? "none" : "3 3"}
                        />
                      ))}

                      {/* Radial Axis Spokes (From center to vertices) */}
                      {radarCategories.map((_, i) => {
                        const angle = (Math.PI * 2 / radarCategories.length) * i - Math.PI / 2;
                        const x = cx + radius * Math.cos(angle);
                        const y = cy + radius * Math.sin(angle);
                        return (
                          <line
                            key={i}
                            x1={cx}
                            y1={cy}
                            x2={x}
                            y2={y}
                            stroke="rgba(99, 102, 241, 0.2)"
                            strokeWidth="1"
                          />
                        );
                      })}

                      {/* Animated Polygon Web Fill */}
                      <motion.polygon
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        points={polygonPointsString}
                        fill="url(#spiderGlow2)"
                        stroke="url(#spiderBorder2)"
                        strokeWidth="2.5"
                        style={{ transformOrigin: `${cx}px ${cy}px` }}
                      />

                      {/* Interactive Nodes & Category Labels */}
                      {radarPoints.map((point, index) => {
                        const isHovered = hoveredDomain?.label === point.label;
                        const labelRadius = radius + 32;
                        const lx = cx + labelRadius * Math.cos(point.angle);
                        const ly = cy + labelRadius * Math.sin(point.angle);

                        return (
                          <g 
                            key={index}
                            className="cursor-pointer transition-all duration-200"
                            onMouseEnter={() => setHoveredDomain(point)}
                            onMouseLeave={() => setHoveredDomain(null)}
                          >
                            {isHovered && (
                              <circle
                                cx={point.x}
                                cy={point.y}
                                r="12"
                                fill="rgba(245, 158, 11, 0.3)"
                                className="animate-ping"
                              />
                            )}
                            <circle
                              cx={point.x}
                              cy={point.y}
                              r={isHovered ? "6" : "4.5"}
                              fill={isHovered ? "#fbbf24" : "#f59e0b"}
                              stroke="#08090d"
                              strokeWidth="2"
                            />
                            <text
                              x={lx}
                              y={ly}
                              textAnchor="middle"
                              dominantBaseline="middle"
                              fill={isHovered ? "#fbbf24" : "#9ca3af"}
                              fontSize="11"
                              fontWeight={isHovered ? "700" : "500"}
                              className="transition-colors duration-200 select-none font-sans"
                            >
                              {point.label}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                </div>

                {/* Right: Domain Breakdown & Interactive Stats */}
                <div className="lg:col-span-6 flex flex-col justify-center">
                  <div className="flex items-center justify-between mb-4 border-b border-gray-800 pb-3">
                    <h3 className="text-xl font-bold text-gray-100 flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
                      Domain Mastery Scores
                    </h3>
                    <span className="text-xs font-mono text-amber-400/80 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20">
                      Weighted
                    </span>
                  </div>

                  {/* Active domain detail card if hovered */}
                  <div className="mb-6 p-4 rounded-xl bg-[#131826] border border-amber-500/25 min-h-[82px] flex flex-col justify-center shadow-inner">
                    {hoveredDomain ? (
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-amber-400 font-semibold text-sm">{hoveredDomain.label}</span>
                          <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
                            {hoveredDomain.value}% Mastery
                          </span>
                        </div>
                        <p className="text-xs text-gray-300">{hoveredDomain.desc}</p>
                      </div>
                    ) : (
                      <p className="text-xs text-gray-400 italic">
                        💡 Hover on any spider web vertex or domain below to inspect specialized stack metrics.
                      </p>
                    )}
                  </div>

                  {/* Stack Domain Bars */}
                  <div className="space-y-3.5">
                    {radarCategories.map((domain, idx) => (
                      <div
                        key={idx}
                        onMouseEnter={() => setHoveredDomain(domain)}
                        onMouseLeave={() => setHoveredDomain(null)}
                        className={`p-2.5 rounded-lg transition-all duration-200 cursor-pointer ${
                          hoveredDomain?.label === domain.label 
                            ? "bg-indigo-500/10 border border-indigo-500/30" 
                            : "hover:bg-gray-800/40 border border-transparent"
                        }`}
                      >
                        <div className="flex justify-between text-xs mb-1.5 font-medium">
                          <span className={hoveredDomain?.label === domain.label ? "text-indigo-300 font-semibold" : "text-gray-300"}>
                            {domain.label}
                          </span>
                          <span className="text-gray-400 font-mono font-semibold">{domain.value}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${domain.value}%` }}
                            transition={{ duration: 0.8, delay: idx * 0.05 }}
                            className="h-full bg-gradient-to-r from-indigo-500 to-sky-400 rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              /* MODE 2: 3D GALAXY ORBIT VISUALIZER */
              <motion.div
                key="orbit-mode"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center justify-center py-6"
              >
                <div className="text-center mb-6 max-w-md">
                  <span className="text-xs uppercase font-mono tracking-widest text-indigo-400 bg-indigo-500/10 px-3.5 py-1.5 rounded-full border border-indigo-500/20">
                    Solar Galaxy Tech Engine
                  </span>
                  <p className="text-xs text-gray-400 mt-2">
                    Hover on orbiting technology satellites to pause and inspect the component constellation.
                  </p>
                </div>

                <OrbitVisualizer />
              </motion.div>
            )}
          </AnimatePresence>

        </SpotlightCard>

        {/* Auto-Sliding Infinite Carousel */}
        <SkillsCarousel skills={allSkills} />

      </div>
    </section>
  );
};

/* ─── Infinite Auto-Sliding Carousel ─── */
const SkillCard = ({ skill }) => (
  <div className="flex-shrink-0 w-[160px] md:w-[185px] mx-2.5">
    <div className="group relative p-4 rounded-2xl bg-[#0e1322]/90 border border-gray-800/80 hover:border-indigo-500/50 transition-all duration-300 shadow-lg hover:shadow-indigo-500/10 cursor-pointer flex flex-col gap-3">
      {/* Glow on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/0 to-sky-500/0 group-hover:from-indigo-500/8 group-hover:to-sky-500/5 transition-all duration-500 pointer-events-none" />

      <div className="flex items-center justify-between">
        <span className={`text-2xl ${skill.color} group-hover:scale-110 transition-transform duration-300`}>
          {skill.icon}
        </span>
        <span className="text-[9px] uppercase font-mono px-1.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
          {skill.badge}
        </span>
      </div>

      <div>
        <p className="text-gray-200 font-semibold text-[13px] group-hover:text-indigo-200 transition-colors leading-tight">{skill.tech}</p>
        <p className="text-gray-500 text-[10px] font-medium mt-0.5">{skill.level}</p>
      </div>

      <div className="w-full">
        <div className="flex justify-between text-[9px] font-mono text-gray-500 mb-1">
          <span>Mastery</span>
          <span className="text-gray-400">{skill.pct}%</span>
        </div>
        <div className="w-full h-1 bg-gray-800/80 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 to-sky-400 rounded-full transition-all duration-700 group-hover:from-indigo-400 group-hover:to-emerald-400"
            style={{ width: `${skill.pct}%` }}
          />
        </div>
      </div>
    </div>
  </div>
);

const InfiniteRow = ({ skills, direction = "left", speed = 35 }) => {
  const trackRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const posRef = useRef(0);
  const rafRef = useRef(null);
  const cardWidth = 210; // approx card + gap
  const totalWidth = skills.length * cardWidth;

  useEffect(() => {
    const velocity = direction === "left" ? -0.5 : 0.5;

    const animate = () => {
      if (!isPaused && trackRef.current) {
        posRef.current += velocity * (speed / 35);
        // seamless loop
        if (posRef.current <= -totalWidth) posRef.current = 0;
        if (posRef.current >= 0 && direction === "right") posRef.current = -totalWidth;
        trackRef.current.style.transform = `translateX(${posRef.current}px)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isPaused, direction, speed, totalWidth]);

  // Duplicate items for seamless loop
  const doubled = [...skills, ...skills];

  return (
    <div
      className="overflow-hidden w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div ref={trackRef} className="flex" style={{ width: `${doubled.length * cardWidth}px` }}>
        {doubled.map((skill, i) => (
          <SkillCard key={`${skill.tech}-${i}`} skill={skill} />
        ))}
      </div>
    </div>
  );
};

const SkillsCarousel = ({ skills }) => {
  // Split into 2 rows
  const half = Math.ceil(skills.length / 2);
  const row1 = skills.slice(0, half);
  const row2 = skills.slice(half);

  return (
    <div className="mt-6 space-y-4 relative">
      {/* Edge fade masks */}
      <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#06080e] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#06080e] to-transparent z-10 pointer-events-none" />

      <InfiniteRow skills={row1} direction="left" speed={30} />
      <InfiniteRow skills={row2} direction="right" speed={38} />
    </div>
  );
};

export default Skills;
