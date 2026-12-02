import { NavLink } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";

const focusAreas = [
  { title: "Frontend", detail: "React, JavaScript, Tailwind CSS" },
  { title: "Backend", detail: "Node.js, Express, REST APIs" },
  { title: "Data", detail: "MySQL, MongoDB" },
  { title: "Mobile", detail: "React Native" },
];

const About = () => (
  <section id="about" className="py-10 md:py-12">
    <div className="max-w-6xl mx-auto px-5 md:px-8">
      <div className="max-w-3xl mb-10">
        <p className="section-label mb-3">About</p>
        <h2 className="section-title mb-5">
          I build useful web and mobile software.
        </h2>
        <p className="section-copy">
          I'm a full-stack developer working with React, Node.js, Express, and databases. My recent work includes an ERP portal, e-commerce platforms, and mobile applications.
        </p>
      </div>

      <div className="grid grid-cols-1 border-y border-gray-700 sm:grid-cols-2 min-[900px]:grid-cols-4">
        {focusAreas.map((area, index) => (
          <div
            key={area.title}
            className={`border-b border-gray-700 py-5 sm:px-5 sm:border-r first:sm:pl-0 last:border-b-0 last:sm:pr-0 ${
              index % 2 === 1 ? "sm:border-r-0" : ""
            } ${index < 2 ? "sm:border-b" : "sm:border-b-0"} ${
              index === 3 ? "min-[900px]:border-r-0" : ""
            } min-[900px]:border-b-0 min-[900px]:border-r`}
          >
            <h3 className="text-sm font-semibold text-white mb-2">{area.title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{area.detail}</p>
          </div>
        ))}
      </div>

      <div className="mt-7 flex flex-wrap gap-3">
        <NavLink to="/resume" className="button-primary w-full sm:w-auto">
          Resume <FiArrowUpRight aria-hidden="true" />
        </NavLink>
        <NavLink to="/projects" className="button-secondary w-full sm:w-auto">
          View projects <FiArrowRight aria-hidden="true" />
        </NavLink>
      </div>
    </div>
  </section>
);

export default About;
