import { Navbar } from "@/components/nav/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Expertise } from "@/components/sections/Expertise";
import { ProjectsList } from "@/components/sections/ProjectsList";
import { Experience } from "@/components/sections/Experience";
import { AIArchitecture } from "@/components/sections/AIArchitecture";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main className="pt-16">
        <Hero />
        <About />
        <Expertise />
        <ProjectsList />
        <Experience />
        <AIArchitecture />
        <Contact />
      </main>
    </div>
  );
}
