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
    <section id="projects" className="py-20 sm:py-28 border-b border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="font-mono text-xs text-[#E50914] uppercase tracking-widest block mb-2">
              Selected Work
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Backend &amp; Full-Stack Projects
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 mt-2 max-w-2xl">
              Verified repositories spanning high-throughput Java/Redis services, full-stack Python/React platforms, C++ packet inspection, and local-first apps.
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-white/[0.03] border border-white/[0.08] self-start md:self-auto">
            {[
              { id: "all", label: "All (4)" },
              { id: "fullstack", label: "Full-Stack (2)" },
              { id: "backend", label: "Backend & Systems (2)" }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as "all" | "fullstack" | "backend")}
                className={`px-3 py-1.5 rounded-md text-xs font-mono whitespace-nowrap transition-colors cursor-pointer ${
                  filter === tab.id
                    ? "bg-[#E50914] text-white"
                    : "text-zinc-400 hover:text-white"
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
        <div className="mt-14 pt-10 border-t border-white/[0.07]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-400">
              Additional Engineering Repositories
            </h3>
            <a
              href="https://github.com/VanshGour?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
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
                className="group surface-card surface-card-hover rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-display font-semibold text-white group-hover:text-[#E50914] transition-colors">
                      {repo.name}
                    </span>
                    <GithubIcon className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
                  </div>
                  <p className="font-mono text-[11px] text-zinc-500 mb-2.5">{repo.stack}</p>
                  <p className="text-xs text-zinc-400 leading-relaxed">{repo.summary}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
