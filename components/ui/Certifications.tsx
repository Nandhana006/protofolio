export default function Certifications() {
  const certifications = [
    "Data Analytics Job Simulation — Deloitte",
    "Data Fundamentals Course — IBM",
    "Basic Python — Google",
    "Data Visualization with Power BI — Great Learning",
  ];

  return (
    <section
      id="certifications"
      className="min-h-screen px-8 py-32"
    >
      <p className="uppercase tracking-[8px] text-yellow-400 text-sm mb-4">
        Learning
      </p>

      <h2 className="text-5xl md:text-7xl font-bold text-yellow-100 mb-16">
        Certifications
      </h2>

      <div className="space-y-6">

        {certifications.map((item) => (
          <div
            key={item}
            className="p-6 rounded-2xl border border-yellow-400/20 bg-white/5 backdrop-blur-lg hover:border-yellow-400 transition-all duration-300 text-xl text-yellow-100"
          >
            {item}
          </div>
        ))}

      </div>
    </section>
  );
}