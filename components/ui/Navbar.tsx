export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-black/30 border-b border-white/10">

      <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">

        <h1 className="text-3xl font-bold text-yellow-300">
          AN
        </h1>

        <div className="flex gap-8 uppercase text-sm tracking-[3px]">

          <a href="#skills">Skills</a>

          <a href="#projects">Projects</a>

          <a href="#certifications">
            Certifications
          </a>

          <a href="#awards">Awards</a>

        </div>

      </div>
    </nav>
  );
}