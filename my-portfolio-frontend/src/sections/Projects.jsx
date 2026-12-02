import { FiExternalLink } from "react-icons/fi";
import recipeApp from "../assets/images/recipeFrame.png";
import guruAi from "../assets/images/guruAI.jpg";
import personalPortfolio from "../assets/images/PersonalPortfolio.png";
import portfoliogenerator from "../assets/images/portfoliogenerator.png";
import sprinkler from "../assets/images/sprinkler.png";
import erpPortal from "../assets/images/erp-portal-dashboard.png";

const webProjects = [
  {
    title: "ERP Portal",
    description: "A School ERP Portal built with React, Node.js, and SQL. RBAC controls access to student, teacher, class, attendance, fee, and exam management.",
    tech: ["React", "Node.js", "SQL", "RBAC"],
    link: "https://erp-portal-132h.onrender.com",
    github: "https://github.com/Divyanshu-chauhan000/ERP_PORTAL",
    image: erpPortal,
  },
  {
    title: "Portfolio Generator",
    description: "A React app for creating portfolio websites from reusable components.",
    tech: ["React", "JavaScript"],
    link: "https://port-folio-generator.vercel.app/",
    github: "https://github.com/Divyanshu-chauhan000/PortFolio_Generator",
    image: portfoliogenerator,
  },
  {
    title: "Landing Page",
    description: "A responsive landing page built with HTML and CSS.",
    tech: ["HTML", "CSS"],
    link: "https://holiday-project-pi.vercel.app/",
    github: "https://github.com/Divyanshu-chauhan000/Holiday-project",
    image: sprinkler,
  },
  {
    title: "Personal Portfolio",
    description: "A React and Tailwind portfolio featuring my work and contact details.",
    tech: ["React", "Tailwind CSS"],
    link: "https://portfolio-main-vt9w-quhzyxba5.vercel.app/",
    github: "https://github.com/Divyanshu-chauhan000/Portfolio-main",
    image: personalPortfolio,
  },
];

const appProjects = [
  {
    title: "Recipe App",
    description: "A recipe sharing app with account access, recipes, and reviews.",
    tech: ["React Native", "Node.js", "MongoDB", "JWT"],
    apk: "https://expo.dev/accounts/dev_code001/projects/frontend/builds/4c4a8fab-1087-4415-b7bb-82e40ee887d7",
    github: "https://github.com/Divyanshu-chauhan000/RecipeApp",
    image: recipeApp,
  },
  {
    title: "AI Image Generator",
    description: "A mobile app that generates images from prompts using Hugging Face models.",
    tech: ["React Native", "Node.js", "Hugging Face"],
    apk: "https://expo.dev/accounts/dev_code001/projects/GuruAI/builds/e70ab88f-fb2b-499b-a529-fb01674e94a8",
    github: "https://github.com/Divyanshu-chauhan000/AI_Image_Generator",
    image: guruAi,
  },
];

const ProjectRow = ({ project }) => (
  <article className={project.image
    ? "grid grid-cols-1 gap-5 border-b border-gray-700 py-6 md:grid-cols-[17rem_minmax(0,1fr)] md:gap-8"
    : "border-b border-gray-700 py-6"
  }>
    {project.image && (
      <div className="aspect-video overflow-hidden rounded-lg border border-gray-700 bg-[#f1f5f9] md:aspect-auto md:h-40">
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          loading="lazy"
          className="w-full h-full object-contain"
        />
      </div>
    )}

    <div className="min-w-0">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
        <h3 className="text-lg md:text-xl font-semibold text-white">{project.title}</h3>
        <div className="flex gap-4 text-sm">
          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-indigo-500 hover:text-indigo-400 inline-flex items-center gap-1">
              Live <FiExternalLink size={13} />
            </a>
          )}
          {project.apk && (
            <a href={project.apk} target="_blank" rel="noopener noreferrer" className="text-indigo-500 hover:text-indigo-400 inline-flex items-center gap-1">
              APK <FiExternalLink size={13} />
            </a>
          )}
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white inline-flex items-center gap-1">
              GitHub <FiExternalLink size={13} />
            </a>
          )}
        </div>
      </div>

      <p className="text-sm text-gray-500 leading-relaxed mb-3">{project.description}</p>
      <ul className="tech-list flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-500">
        {project.tech.map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>
    </div>
  </article>
);

const ProjectGroup = ({ title, projects }) => (
  <div className="mb-10 last:mb-0">
    <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-2">{title}</h3>
    <div className="border-t border-gray-700">
      {projects.map((project) => (
        <ProjectRow key={project.title} project={project} />
      ))}
    </div>
  </div>
);

const Projects = () => (
  <section id="projects" className="py-10 md:py-12">
    <div className="max-w-6xl mx-auto px-5 md:px-8">
      <div className="mb-7">
        <p className="section-label mb-3">Selected work</p>
        <h2 className="section-title">Projects</h2>
      </div>

      <ProjectGroup title="Web" projects={webProjects} />
      <ProjectGroup title="Mobile" projects={appProjects} />
    </div>
  </section>
);

export default Projects;
