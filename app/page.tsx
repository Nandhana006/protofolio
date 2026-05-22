import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/ui/Hero";
import Skills from "@/components/ui/Skills";
import Projects from "@/components/ui/Projects";
import Certifications from "@/components/ui/Certifications";
import Awards from "@/components/ui/Awards";

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen">
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Certifications />
      <Awards />
    </main>
  );
}