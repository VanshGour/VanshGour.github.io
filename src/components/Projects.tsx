import React, { useState } from "react";
import { projects, moreRepositories } from "../data/projects";
import type { Project } from "../data/projects";
import { ProjectCard } from "./ProjectCard";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./Icons";

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<"all" | "fullstack" | "backend">("all");

  const visibleProjects =
    filter === "all" ? projects : projects.filter((p) => p.filterGroup === filter);

  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-xs font-semibold text-[#EA580C] uppercase tracking-widest block mb-2">
              Selected Work
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#141210] tracking-tight">
              Backend &amp; Full-Stack Projects
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] mt-2 max-w-2xl">
              Verified repositories spanning high-throughput Java &amp; Redis backends, full-stack AI systems, local Hybrid RAG, and MCP security infrastructure.
            </p>
          </div>

          <div className="inline-flex flex-wrap md:flex-nowrap shrink-0 items-center gap-1 p-1 rounded-full bg-white border border-[#E7E1D8] self-start md:self-auto shadow-xs">
            {[
              { id: "all", label: "All (4)" },
              { id: "fullstack", label: "Full-Stack & AI (2)" },
              { id: "backend", label: "Backend & Infra (2)" }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as "all" | "fullstack" | "backend")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono whitespace-nowrap transition-colors cursor-pointer ${
                  filter === tab.id
                    ? "bg-[#EA580C] text-white font-medium"
                    : "text-[#57534E] hover:text-[#141210]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Flagship 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
              index={index}
            />
          ))}
        </div>

        {/* Additional Verified Repositories */}
        <div className="mt-14 pt-10 border-t border-[#E7E1D8]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#78716C]">
              More Engineering Repositories
            </h3>
            <a
              href="https://github.com/VanshGour?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono font-medium text-[#57534E] hover:text-[#EA580C] transition-colors"
            >
              <span>All on GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {moreRepositories.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group editorial-card editorial-card-hover rounded-2xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-display font-bold text-[#141210] group-hover:text-[#EA580C] transition-colors">
                      {repo.name}
                    </span>
                    <GithubIcon className="w-4 h-4 text-[#78716C] group-hover:text-[#141210] transition-colors" />
                  </div>
                  <p className="font-mono text-[11px] text-[#78716C] mb-2">{repo.stack}</p>
                  <p className="text-xs text-[#57534E] leading-relaxed">{repo.summary}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
