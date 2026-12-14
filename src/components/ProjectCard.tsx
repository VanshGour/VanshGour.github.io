import React from "react";
import { motion } from "framer-motion";
import type { Project } from "../data/projects";
import { ArrowRight, Lock } from "lucide-react";
import { GithubIcon } from "./Icons";
import {
  TaskSaathiVisual,
  CareerPilotVisual,
  UrlShortenerVisual,
  DpiVisual
} from "./ProjectVisuals";

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect, index }) => {
  const renderVisual = () => {
    switch (project.type) {
      case "tasksaathi":
        return <TaskSaathiVisual />;
      case "careerpilot":
        return <CareerPilotVisual />;
      case "urlshortener":
        return <UrlShortenerVisual />;
      case "dpi":
        return <DpiVisual />;
      default:
        return null;
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="surface-card surface-card-hover rounded-2xl p-5 sm:p-7 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[11px] font-semibold text-[#E50914]">
              {project.number}
            </span>
            <span className="text-zinc-700">/</span>
            <span className="font-mono text-[11px] text-zinc-400 uppercase tracking-wider">
              {project.category}
            </span>
          </div>
        </div>

        <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-2.5 tracking-tight">
          {project.title}
        </h3>

        <p className="text-sm text-zinc-400 leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Key Metric Badges */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.metrics.map((metric) => (
            <span
              key={metric}
              className="px-2.5 py-1 rounded-md bg-[#E50914]/10 border border-[#E50914]/25 font-mono text-[11px] text-zinc-200"
            >
              {metric}
            </span>
          ))}
        </div>
      </div>

      {/* Interactive Domain Visual */}
      <div className="my-2">{renderVisual()}</div>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-1.5 mt-4 mb-5">
        {project.technologies.slice(0, 6).map((tech) => (
          <span
            key={tech}
            className="px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.07] font-mono text-[10px] text-zinc-400"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Card Footer */}
      <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-white hover:text-[#E50914] transition-colors cursor-pointer group"
        >
          <span>Architecture &amp; Case Study</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </button>

        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-xs font-mono text-zinc-200 transition-colors"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>Code</span>
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.02] border border-white/[0.06] text-[11px] font-mono text-zinc-500">
            <Lock className="w-3 h-3" />
            <span>{project.repoStatus || "Private Repo"}</span>
          </span>
        )}
      </div>
    </motion.article>
  );
};
