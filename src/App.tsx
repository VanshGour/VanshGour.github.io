import React, { useEffect, useState } from "react";
import { ScrollProgress } from "./components/ScrollProgress";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import { Experience } from "./components/Experience";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { ProjectModal } from "./components/ProjectModal";
import { ResumeModal } from "./components/ResumeModal";
import { CommandPalette } from "./components/CommandPalette";
import type { Project } from "./data/projects";

export const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FAF8F5] text-[#141210] font-sans selection:bg-[#EA580C] selection:text-white overflow-x-hidden">
      <ScrollProgress />

      <Navbar
        onOpenResume={() => setResumeOpen(true)}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main className="relative z-10">
        <Hero
          onOpenResume={() => setResumeOpen(true)}
          onOpenCommand={() => setCommandOpen(true)}
        />
        <Projects onSelectProject={(p) => setSelectedProject(p)} />
        <Skills onOpenResume={() => setResumeOpen(true)} />
        <Experience />
        <Contact onOpenResume={() => setResumeOpen(true)} />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onOpenResume={() => setResumeOpen(true)}
        onSelectProject={(p) => setSelectedProject(p)}
      />
    </div>
  );
};

export default App;
