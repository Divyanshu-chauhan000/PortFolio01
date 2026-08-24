import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTerminal, FaCode, FaCheck, FaCopy } from "react-icons/fa";
import { VscJson, VscTerminalBash } from "react-icons/vsc";
import { SiTypescript } from "react-icons/si";

const tabs = [
  {
    id: "profile",
    name: "profile.json",
    icon: <VscJson className="text-amber-400" />,
    content: `{
  "developer": "Divyanshu Chauhan",
  "role": "Full Stack Engineer",
  "status": "Available for Hire 🟢",
  "location": "India 🇮🇳",
  "education": "Computer Science & Engineering",
  "passion": "Building Scalable & Delightful Web Apps"
}`,
  },
  {
    id: "stack",
    name: "stack.ts",
    icon: <SiTypescript className="text-blue-400" />,
    content: `interface TechStack {
  frontend: ["React.js", "React Native", "Tailwind CSS", "ES6+"];
  backend: ["Node.js", "Express.js", "RESTful APIs", "JWT"];
  database: ["MongoDB", "Mongoose", "Indexing"];
  languages: ["JavaScript", "C / C++", "Python"];
  deployment: ["Vercel", "Render", "Git / GitHub"];
}`,
  },
  {
    id: "mission",
    name: "mission.sh",
    icon: <VscTerminalBash className="text-emerald-400" />,
    content: `#!/usr/bin/env bash
# Execute developer workflow
git checkout -b feature/world-class-product
npm run test:fast && npm run build
echo "🚀 Delivering high-performance software."
curl -X POST https://portfolio.api/hire --data "candidate=divyanshu"`,
  },
];

const TerminalWidget = () => {
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(activeTab.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full rounded-2xl bg-[#090c14]/95 border border-amber-500/25 shadow-2xl shadow-black/80 overflow-hidden font-mono text-xs backdrop-blur-md">
      {/* Top Titlebar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#0d111c] border-b border-gray-800/80 select-none">
        {/* macOS Style Traffic Dots */}
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80 hover:opacity-100 cursor-pointer" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80 hover:opacity-100 cursor-pointer" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/80 hover:opacity-100 cursor-pointer" />
          <span className="ml-2 text-[11px] text-gray-400 font-medium hidden sm:inline-flex items-center gap-1.5">
            <FaTerminal className="text-[10px] text-amber-400" />
            bash ~ divyanshu-dev
          </span>
        </div>

        {/* Copy code button */}
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#161b2c] hover:bg-[#1f263d] border border-gray-700/60 text-gray-300 transition-all text-[11px]"
          title="Copy code"
        >
          {copied ? (
            <>
              <FaCheck className="text-emerald-400 text-[10px]" />
              <span className="text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
              <FaCopy className="text-[10px] text-gray-400" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Tabs list */}
      <div className="flex items-center bg-[#0a0d16] border-b border-gray-800/60 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => {
          const isActive = activeTab.id === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-2 px-4 py-2.5 text-[11px] border-r border-gray-800/60 transition-all whitespace-nowrap ${
                isActive
                  ? "bg-[#0f1422] text-amber-300 font-semibold border-b-2 border-b-amber-400"
                  : "text-gray-400 hover:text-gray-200 hover:bg-[#0d101b]"
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.name}</span>
            </button>
          );
        })}
      </div>

      {/* Code Editor Body */}
      <div className="p-4 sm:p-5 text-gray-300 leading-relaxed overflow-x-auto min-h-[160px] bg-[#070910]">
        <AnimatePresence mode="wait">
          <motion.pre
            key={activeTab.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="text-[11.5px] sm:text-xs leading-relaxed text-gray-300 selection:bg-amber-500/30 selection:text-amber-200"
          >
            <code>
              {activeTab.content.split("\n").map((line, idx) => (
                <div key={idx} className="table-row">
                  <span className="table-cell pr-4 select-none text-gray-600 text-[10px] text-right">
                    {idx + 1}
                  </span>
                  <span className="table-cell">
                    {/* Basic syntax highlight for key strings */}
                    {line.includes('"developer"') || line.includes('"role"') || line.includes('"status"') || line.includes('"location"') || line.includes('frontend:') || line.includes('backend:') ? (
                      <span className="text-amber-300">{line}</span>
                    ) : line.startsWith("#") ? (
                      <span className="text-gray-500 italic">{line}</span>
                    ) : line.includes("interface") || line.includes("echo") || line.includes("curl") ? (
                      <span className="text-purple-400">{line}</span>
                    ) : (
                      line
                    )}
                  </span>
                </div>
              ))}
            </code>
          </motion.pre>
        </AnimatePresence>
      </div>

      {/* Footer bar */}
      <div className="px-4 py-2 bg-[#0a0d16] border-t border-gray-800/60 flex items-center justify-between text-[10px] text-gray-500">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          LF UTF-8 • React 19 Engine
        </span>
        <span className="text-amber-400/80 font-mono">100% Type-Safe</span>
      </div>
    </div>
  );
};

export default TerminalWidget;
