const skillGroups = [
  {
    title: "Frontend",
    skills: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "Responsive UI"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT", "Middleware"],
  },
  {
    title: "Mobile",
    skills: ["React Native", "Android", "iOS"],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "MySQL", "Mongoose", "NoSQL"],
  },
  {
    title: "AI & LLM",
    skills: ["LLM APIs", "RAG", "Hugging Face", "OpenRouter", "Gemini", "Grok", "Ollama"],
  },
  {
    title: "Languages & Tools",
    skills: ["JavaScript", "C", "C++", "Python", "Git & GitHub", "Postman", "Agile"],
  },
];

const Skills = () => (
  <section id="skills" className="py-10 md:py-12">
    <div className="max-w-6xl mx-auto px-5 md:px-8">
      <div className="mb-7">
        <p className="section-label mb-3">Skills</p>
        <h2 className="section-title">Technologies I work with</h2>
      </div>

      <div className="skill-groups">
        {skillGroups.map((group) => (
          <div key={group.title} className="skill-group">
            <h3 className="text-sm font-semibold text-white mb-3">{group.title}</h3>
            <ul className="space-y-2">
              {group.skills.map((skill) => (
                <li key={skill} className="text-sm text-gray-500">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
