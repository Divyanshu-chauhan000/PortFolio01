import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiExternalLink, FiX, FiArrowRight, FiBox, FiUsers, FiShoppingBag, FiTrash2 } from "react-icons/fi";
import { HiOutlineBriefcase } from "react-icons/hi";
import SpotlightCard from "../components/SpotlightCard";

// Project Logos
import karyorLogo from "../assets/images/karyor-logo.png";
import fluencerLogo from "../assets/images/fluencer-logo.jpg";
import ecoscrapLogo from "../assets/images/ecoscrap-logo.jpg";


// ─── Project Data ──────────────────────────────────────────────────────────────
const clientProjects = [
  {
    id: "karyor",
    name: "Karyor",
    url: "https://karyor.com",
    industry: "Mustard Oil · E-commerce",
    tagline: "End-to-end MERN e-commerce platform with payments & shipping.",
    description:
      "Karyor is a mustard oil business and e-commerce platform. I handled the complete technical implementation — from frontend interfaces to backend APIs, database design, payment flow, and production deployment.",
    role: "Full-Stack Developer (End-to-End)",
    icon: <FiShoppingBag />,
    image: karyorLogo,
    accentFrom: "from-indigo-500",
    accentTo: "to-sky-400",
    accentShadow: "shadow-indigo-500/20",
    glowBg: "bg-indigo-500/8",
    borderHover: "hover:border-indigo-500/50",
    tags: ["MERN", "E-commerce", "Razorpay", "Shiprocket", "Admin Panel", "VPS"],
    overview:
      "Karyor is a production e-commerce platform for a mustard oil business. The project required a full digital product — customer-facing storefront, cart & checkout, real-time order tracking, and a comprehensive admin dashboard.",
    myRole: [
      "Frontend development (React, responsive UI)",
      "Backend REST API development (Node.js, Express)",
      "MongoDB database design & integration",
      "Razorpay payment gateway integration",
      "Shiprocket shipping API integration",
      "Custom admin panel for orders, products & users",
      "VPS server setup, deployment & production maintenance",
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Razorpay", "Shiprocket API", "Admin Panel", "VPS Hosting"],
    keyWork: "Built a scalable MERN e-commerce system with live payment processing via Razorpay, automated shipping management via Shiprocket, and a custom admin panel — all deployed and maintained on a VPS in production.",
    featured: true,
  },
  {
    id: "fluencer",
    name: "The Fluencer",
    url: "https://thefluencer.in",
    industry: "Influencer Marketing · Brand Platform",
    tagline: "Platform connecting brands with influencers for collaborative campaigns.",
    description:
      "The Fluencer is a brand-to-influencer connection platform. Brands can discover relevant influencers, collaborate, and commission promotional services. I developed the complete platform as a full-stack product.",
    role: "Full-Stack Developer",
    icon: <FiUsers />,
    image: fluencerLogo,
    accentFrom: "from-violet-500",
    accentTo: "to-indigo-400",
    accentShadow: "shadow-violet-500/20",
    glowBg: "bg-violet-500/8",
    borderHover: "hover:border-violet-500/50",
    tags: ["MERN", "Influencer Marketing", "Brand Platform", "Full Stack"],
    overview:
      "The Fluencer bridges the gap between brands and influencers, enabling discovery, connection, and collaboration in a single ecosystem. The platform supports brand-side and influencer-side interaction flows.",
    myRole: [
      "Full-stack platform development (MERN)",
      "Frontend UI/UX implementation",
      "Backend API & business logic development",
      "Database design for brand/influencer relationships",
      "Brand ↔ Influencer interaction flows",
      "Production implementation & deployment",
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "REST API", "Full Stack"],
    keyWork: "Designed and built a dual-user-role platform enabling brands to discover, connect, and commission influencers — with backend APIs handling matchmaking, communication, and service workflows.",
    featured: false,
  },
  {
    id: "buylow",
    name: "Buy Low India",
    url: "https://buylowindia.com",
    industry: "Retail · Shopping Mall",
    tagline: "Official web platform for a shopping mall in Zirakpur, Punjab.",
    description:
      "Buy Low India is the official website for a shopping mall in Zirakpur, Punjab. My primary contribution was backend development — building and maintaining the APIs, database, and payment functionality.",
    role: "Backend & Full-Stack Developer",
    icon: <FiBox />,
    accentFrom: "from-sky-500",
    accentTo: "to-emerald-400",
    accentShadow: "shadow-sky-500/20",
    glowBg: "bg-sky-500/8",
    borderHover: "hover:border-sky-500/50",
    tags: ["MERN", "Backend", "API", "Payment Integration", "E-commerce"],
    overview:
      "Buy Low India is a retail/shopping mall web platform based in Zirakpur, Punjab. The project required robust backend architecture, secure payment integration, and reliable API infrastructure.",
    myRole: [
      "Backend development (Node.js, Express)",
      "MongoDB database design & integration",
      "REST API development & maintenance",
      "Payment gateway integration",
      "Backend functionality & production maintenance",
    ],
    techStack: ["Node.js", "Express.js", "MongoDB", "REST API", "Payment Integration", "MERN"],
    keyWork: "Built and maintained the backend infrastructure for a live retail platform — covering API development, payment integration, and database management in a production environment.",
    featured: false,
  },
  {
    id: "ecoscrap",
    name: "EcoScrap",
    url: "https://ecoscrap.in",
    industry: "Scrap Collection · Recycling",
    tagline: "Book a nearby scrap collector. Recycle conveniently. Earn rewards.",
    description:
      "EcoScrap is a scrap pickup booking platform. Users can book an available kabadiwala or scrap collector near them. The platform also includes an earning model for user participation.",
    role: "Full-Stack Developer (Web + Mobile App)",
    icon: <FiTrash2 />,
    image: ecoscrapLogo,
    accentFrom: "from-emerald-500",
    accentTo: "to-sky-400",
    accentShadow: "shadow-emerald-500/20",
    glowBg: "bg-emerald-500/8",
    borderHover: "hover:border-emerald-500/50",
    tags: ["MERN", "Scrap Collection", "Booking Platform", "Full Stack"],
    overview:
      "EcoScrap connects users with nearby scrap collectors for convenient pickup booking. Users can place a pickup request and a nearby kabadiwala is notified. The platform also supports an earning model for user participation.",
    myRole: [
      "Website frontend development (React)",
      "Backend API & business logic (Node.js, Express)",
      "Database design & integration (MongoDB)",
      "Scrap pickup booking flow",
      "User & collector management",
      "Production deployment",
    ],
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "REST API", "Full Stack"],
    keyWork: "Developed a full-stack booking platform connecting users with nearby scrap collectors — including real-time availability logic, user flow, and a participation-based earning model.",
    note: "Mobile application developed separately — coming soon to the portfolio.",
    featured: false,
  },
];

// ─── Tag Badge ─────────────────────────────────────────────────────────────────
const TagBadge = ({ tag, accent }) => (
  <span className={`inline-flex text-[10px] md:text-[11px] font-mono px-2.5 py-0.5 rounded-full border ${
    accent
      ? "bg-indigo-500/10 text-indigo-300 border-indigo-500/20"
      : "bg-gray-800/80 text-gray-400 border-gray-700/60"
  }`}>
    {tag}
  </span>
);

// ─── Detail Modal ──────────────────────────────────────────────────────────────
const ProjectModal = ({ project, onClose }) => (
  <motion.div
    className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={onClose}
  >
    <motion.div
      className="relative bg-[#0b0f1a] border border-gray-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl shadow-black/80"
      initial={{ opacity: 0, scale: 0.94, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: 16 }}
      transition={{ type: "spring", bounce: 0.1, duration: 0.3 }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Modal Header */}
      <div className={`relative p-6 border-b border-gray-800/80 overflow-hidden`}>
        <div className={`absolute inset-0 bg-gradient-to-br ${project.accentFrom} ${project.accentTo} opacity-[0.06] pointer-events-none`} />
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${project.accentFrom} ${project.accentTo} flex items-center justify-center text-white text-xl shadow-lg ${project.accentShadow} overflow-hidden`}>
              {project.image ? (
                <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
              ) : (
                project.icon
              )}
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">{project.name}</h3>
              <p className="text-xs text-gray-400 font-mono mt-0.5">{project.industry}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-gray-800/60 flex-shrink-0"
            aria-label="Close modal"
          >
            <FiX size={20} />
          </button>
        </div>
        <p className="text-gray-400 text-sm mt-4 leading-relaxed">{project.overview}</p>
      </div>

      {/* Modal Body */}
      <div className="p-6 space-y-6">
        {/* My Role */}
        <div>
          <h4 className="text-xs uppercase font-mono tracking-widest text-indigo-400 mb-3">My Role</h4>
          <ul className="space-y-2">
            {project.myRole.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-gray-300 text-sm">
                <span className="text-indigo-400 mt-0.5 flex-shrink-0">›</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Key Technical Work */}
        <div className="p-4 rounded-xl bg-indigo-500/5 border border-indigo-500/15">
          <h4 className="text-xs uppercase font-mono tracking-widest text-indigo-400 mb-2">Key Implementation</h4>
          <p className="text-gray-300 text-sm leading-relaxed">{project.keyWork}</p>
        </div>

        {/* Technologies */}
        <div>
          <h4 className="text-xs uppercase font-mono tracking-widest text-gray-500 mb-3">Technologies</h4>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((t, i) => (
              <TagBadge key={i} tag={t} accent />
            ))}
          </div>
        </div>

        {/* Note */}
        {project.note && (
          <p className="text-gray-500 text-xs italic border-l-2 border-gray-700 pl-3">{project.note}</p>
        )}

        {/* CTA */}
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gradient-to-r ${project.accentFrom} ${project.accentTo} text-white font-semibold text-sm shadow-lg ${project.accentShadow} hover:opacity-90 transition-all duration-200`}
        >
          Visit Live Website <FiExternalLink size={14} />
        </a>
      </div>
    </motion.div>
  </motion.div>
);

// ─── Featured Card (large) ─────────────────────────────────────────────────────
const FeaturedCard = ({ project, onOpen }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.55 }}
    className="lg:col-span-2"
  >
    <SpotlightCard
      className={`group relative overflow-hidden h-full flex flex-col justify-between cursor-pointer ${project.borderHover} transition-all duration-300`}
      onClick={onOpen}
    >
      {/* Background gradient glow */}
      <div className={`absolute top-0 left-0 w-72 h-72 ${project.glowBg} rounded-full blur-[120px] pointer-events-none`} />

      <div className="relative z-10 p-7 md:p-8 flex flex-col h-full gap-6">
        {/* Top row */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.accentFrom} ${project.accentTo} flex items-center justify-center text-white text-xl shadow-lg ${project.accentShadow} group-hover:scale-105 transition-transform overflow-hidden`}>
              {project.image ? (
                <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
              ) : (
                project.icon
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] uppercase tracking-widest font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full border border-indigo-500/20">
                  Featured Client Work
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">{project.name}</h3>
              <p className="text-gray-400 text-xs font-mono mt-0.5">{project.industry}</p>
            </div>
          </div>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r ${project.accentFrom} ${project.accentTo} text-white font-semibold text-xs shadow-lg ${project.accentShadow} hover:opacity-90 transition-all whitespace-nowrap`}
          >
            Live Website <FiExternalLink size={12} />
          </a>
        </div>

        {/* Description */}
        <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-xl">{project.description}</p>

        {/* Role pill */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500 font-mono uppercase tracking-widest">My Role:</span>
          <span className="text-xs font-semibold text-gray-200 bg-gray-800/70 border border-gray-700/60 px-3 py-1 rounded-full">{project.role}</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((t, i) => <TagBadge key={i} tag={t} accent={i === 0} />)}
        </div>

        {/* Footer CTA */}
        <div className="flex items-center gap-2 text-indigo-400 text-sm font-medium group-hover:gap-3 transition-all mt-auto">
          <span>View Case Details</span>
          <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </SpotlightCard>
  </motion.div>
);

// ─── Compact Card ──────────────────────────────────────────────────────────────
const CompactCard = ({ project, index, onOpen }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{ duration: 0.5, delay: index * 0.08 }}
  >
    <SpotlightCard
      className={`group relative overflow-hidden h-full flex flex-col cursor-pointer ${project.borderHover} transition-all duration-300`}
      onClick={onOpen}
    >
      <div className={`absolute top-0 right-0 w-40 h-40 ${project.glowBg} rounded-full blur-[80px] pointer-events-none`} />
      <div className="relative z-10 p-5 md:p-6 flex flex-col h-full gap-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${project.accentFrom} ${project.accentTo} flex items-center justify-center text-white text-base shadow-md ${project.accentShadow} group-hover:scale-105 transition-transform flex-shrink-0 overflow-hidden`}>
            {project.image ? (
              <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
            ) : (
              project.icon
            )}
          </div>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-gray-500 hover:text-gray-200 transition-colors flex-shrink-0"
            aria-label={`Visit ${project.name}`}
          >
            <FiExternalLink size={16} />
          </a>
        </div>

        {/* Title */}
        <div>
          <h3 className="text-lg font-bold text-white group-hover:text-indigo-200 transition-colors">{project.name}</h3>
          <p className="text-[11px] text-gray-500 font-mono mt-0.5">{project.industry}</p>
        </div>

        {/* Description */}
        <p className="text-gray-400 text-[13px] leading-relaxed flex-1">{project.tagline}</p>

        {/* Role */}
        <span className="text-[11px] text-gray-500 font-mono">{project.role}</span>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((t, i) => <TagBadge key={i} tag={t} />)}
          {project.tags.length > 3 && (
            <span className="text-[10px] text-gray-600 font-mono self-center">+{project.tags.length - 3}</span>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center gap-1.5 text-xs text-gray-500 group-hover:text-indigo-400 transition-colors mt-auto pt-1 border-t border-gray-800/70">
          <span>View Details</span>
          <FiArrowRight size={11} className="group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </SpotlightCard>
  </motion.div>
);

// ─── Main Section ──────────────────────────────────────────────────────────────
const ClientWork = () => {
  const [activeProject, setActiveProject] = useState(null);
  const featured = clientProjects.find((p) => p.featured);
  const compact = clientProjects.filter((p) => !p.featured);

  return (
    <section id="client-work" className="py-20 md:py-28 relative overflow-hidden">
      {/* Ambient lighting */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-indigo-500/6 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sky-500/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-5 md:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono mb-4"
          >
            <HiOutlineBriefcase /> Selected Client Work
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4"
          >
            Real{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-sky-300 to-emerald-300 bg-clip-text text-transparent">
              Client Projects
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-gray-400 text-sm md:text-base max-w-xl mx-auto"
          >
            Real-world digital products I've developed, integrated, and deployed for clients — not demos.
          </motion.p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-6 mb-8">
          {/* Featured (spans 2 cols on desktop) */}
          <FeaturedCard project={featured} onOpen={() => setActiveProject(featured)} />

          {/* First compact card */}
          <CompactCard project={compact[0]} index={0} onOpen={() => setActiveProject(compact[0])} />
        </div>

        {/* Bottom 2 compact cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
          {compact.slice(1).map((project, i) => (
            <CompactCard key={project.id} project={project} index={i + 1} onOpen={() => setActiveProject(project)} />
          ))}
        </div>

        {/* Credibility Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mt-14 text-center"
        >
          <div className="inline-block px-6 py-4 rounded-2xl bg-[#0e1322]/80 border border-gray-800/80 max-w-2xl">
            <p className="text-gray-400 text-sm leading-relaxed">
              From e-commerce platforms and influencer ecosystems to retail and scrap-collection solutions,{" "}
              <span className="text-gray-200 font-medium">
                I build and deploy real-world digital products across different industries.
              </span>
            </p>
          </div>
        </motion.div>

      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {activeProject && (
          <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default ClientWork;
