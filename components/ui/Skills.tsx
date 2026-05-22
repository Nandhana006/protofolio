export default function Skills() {
  const skills = [
    "Python",
    "Machine Learning",
    "Data Science",
    "Power BI",
    "SQL",
    "Cloud Computing",
    "Canva",
    "Content Writing",
  ];

  return (
    <section
      id="skills"
      className="min-h-screen px-8 py-32 flex flex-col justify-center"
    >
      <p className="uppercase tracking-[8px] text-yellow-400 text-sm mb-4">
        Expertise
      </p>

      <h2 className="text-5xl md:text-7xl font-bold text-yellow-100 mb-16">
        Skills
      </h2>

      <div className="flex flex-wrap gap-6">
        {skills.map((skill) => (
          <div
            key={skill}
            className="px-8 py-4 rounded-full border border-yellow-400/40 bg-white/5 backdrop-blur-lg text-yellow-300 hover:bg-yellow-400 hover:text-black transition-all duration-300"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}