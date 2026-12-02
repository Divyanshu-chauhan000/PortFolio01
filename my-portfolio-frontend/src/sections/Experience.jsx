const responsibilities = [
  "Built and maintained web applications with React, Node.js, Express, and MongoDB.",
  "Worked on LLM API integrations and RAG features, alongside cross-platform React Native applications.",
  "Supported payment and email integrations, deployments, and issue resolution across frontend and backend.",
];

const Experience = () => (
  <section id="experience" className="py-10 md:py-12">
    <div className="mx-auto max-w-6xl px-5 md:px-8">
      <div className="mb-7">
        <p className="section-label mb-3">Experience</p>
        <h2 className="section-title">Professional experience</h2>
      </div>

      <article className="grid gap-4 border-y border-gray-700 py-6 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-10">
        <div>
          <h3 className="font-semibold text-white">Application Developer</h3>
          <p className="mt-1 text-sm text-gray-500">Viz Digital</p>
          <p className="mt-2 text-sm text-gray-500">
            Mar 2026 <span aria-hidden="true">—</span> Sep 2026
          </p>
        </div>
        <ul className="section-copy list-disc space-y-2 pl-5 text-sm marker:text-gray-500">
          {responsibilities.map((responsibility) => (
            <li key={responsibility}>{responsibility}</li>
          ))}
        </ul>
      </article>

      <div className="grid gap-6 border-b border-gray-700 py-6 sm:grid-cols-2 sm:gap-10">
        <div>
          <p className="section-label mb-2">Education</p>
          <h3 className="font-semibold text-white">
            B.Tech, Computer Science &amp; Engineering
          </h3>
          <p className="section-copy mt-1 text-sm">
            Swami Vivekananda Institute of Engineering &amp; Technology · 2023–Present
          </p>
        </div>
        <div>
          <p className="section-label mb-2">Achievements</p>
          <ul className="section-copy space-y-1 text-sm">
            <li>5th place among 400+ teams at a hackathon</li>
            <li>4th place at Ideathon Conclave</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
