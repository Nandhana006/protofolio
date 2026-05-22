export default function Awards() {
  const awards = [
    "Best Presentation Award",
    "Technical Event Coordinator",
    "Hackathon Participant",
    "Content Writing Recognition",
  ];

  return (
    <section
      id="awards"
      className="min-h-screen px-8 py-32"
    >
      <p className="uppercase tracking-[8px] text-yellow-400 text-sm mb-4">
        Recognition
      </p>

      <h2 className="text-5xl md:text-7xl font-bold text-yellow-100 mb-16">
        Awards & Activities
      </h2>

      <div className="grid md:grid-cols-2 gap-8">

        {awards.map((award) => (
          <div
            key={award}
            className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-lg hover:border-yellow-400/50 transition-all duration-300"
          >
            <h3 className="text-2xl font-semibold text-yellow-300">
              {award}
            </h3>
          </div>
        ))}

      </div>
    </section>
  );
}