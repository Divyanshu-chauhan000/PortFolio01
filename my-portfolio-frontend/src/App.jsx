import React from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import SkillsPage from "./pages/SkillsPage";
import ProjectsPage from "./pages/ProjectsPage";
import ContactPage from "./pages/ContactPage";
import Resume from "./components/Resume";
import CustomCursor from "./components/CustomCursor";

const App = () => {
  return (
    <div className="bg-graph text-white min-h-screen">
      {/* Custom cursor with arrow + bubble (interactive on whole site) */}
      <CustomCursor />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/skills" element={<SkillsPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/resume" element={<Resume/>}/>
        <Route path="*" element={<HomePage />} />
      </Routes>
    </div>
  );
};

export default App;
