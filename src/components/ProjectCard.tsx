import React from "react";
import { motion } from "framer-motion";
import type { Project } from "../data/projects";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "./Icons";
import {
  CareerPilotVisual,
  UrlShortenerVisual,
  LearnMateVisual,
  McpGatewayVisual
} from "./ProjectVisuals";

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect, index }) => {
  const renderVisual = () => {
    switch (project.type) {
      case "careerpilot":
        return <CareerPilotVisual />;
      case "urlshortener":
        return <UrlShortenerVisual />;
      case "learnmate":
        return <LearnMateVisual />;
      case "mcpgateway":
        return <McpGatewayVisual />;
      default:
        return null;
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="editorial-card editorial-card-hover rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-bold text-[#EA580C]">
              {project.number}
            </span>
            <span className="text-[#D6CEC2]">/</span>
            <span className="font-mono text-[11px] text-[#78716C] uppercase tracking-wider">
              {project.category}
            </span>
          </div>
        </div>

        <h3 className="font-display font-bold text-xl sm:text-2xl text-[#141210] mb-2.5 tracking-tight">
          {project.title}
        </h3>

        <p className="text-sm text-[#57534E] leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Key Metric Pills */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.metrics.map((metric) => (
            <span
              key={metric}
              className="px-2.5 py-1 rounded-full bg-[#FFF4ED] border border-[#FED7AA] font-mono text-[11px] font-medium text-[#C2410C]"
            >
              {metric}
            </span>
          ))}
        </div>
      </div>

      {/* Interactive Preview */}
      <div className="my-2">{renderVisual()}</div>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-1.5 mt-4 mb-5">
        {project.technologies.slice(0, 6).map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-0.5 rounded-full bg-[#F7F4EF] border border-[#E7E1D8] font-mono text-[10px] text-[#57534E]"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Card Footer */}
      <div className="pt-4 border-t border-[#E7E1D8] flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#141210] hover:text-[#EA580C] transition-colors cursor-pointer group"
        >
          <span>Architecture &amp; Case Study</span>
          <ArrowUpRight className="w-4 h-4 text-[#EA580C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>

        <div className="flex items-center gap-2">
          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFF4ED] hover:bg-[#EA580C] border border-[#FED7AA] text-[#C2410C] hover:text-white text-xs font-mono transition-colors"
            >
              <ExternalLink className="w-3 h-3" />
              <span>Live</span>
            </a>
          )}

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F4F1EC] hover:bg-[#141210] text-[#141210] hover:text-white text-xs font-mono transition-colors"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>Code</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
};
