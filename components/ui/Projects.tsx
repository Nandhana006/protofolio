export default function Projects() {
  const projects = [
    {
      title: "AI Resume Analyzer",
      desc: "Machine learning project for resume screening.",
    },
    {
      title: "Portfolio Website",
      desc: "Modern animated personal portfolio using Next.js.",
    },
    {
      title: "Data Visualization Dashboard",
      desc: "Interactive dashboard using Power BI.",
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen px-8 py-32"
    >
      <p className="uppercase tracking-[8px] text-yellow-400 text-sm mb-4">
        Work
      </p>

      <h2 className="text-5xl md:text-7xl font-bold text-yellow-100 mb-16">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        {projects.map((project) => (
          <div
            key={project.title}
            className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-lg hover:border-yellow-400/50 transition-all duration-300"
          >
            <h3 className="text-2xl font-bold text-yellow-300 mb-4">
              {project.title}
            </h3>

            <p className="text-gray-300 leading-7">
              {project.desc}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
}