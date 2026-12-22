import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "../data/projects";
import { X, CheckCircle2, AlertCircle, Lightbulb, Layers, Cpu, ShieldAlert, ExternalLink } from "lucide-react";
import { GithubIcon } from "./Icons";
import {
  CareerPilotVisual,
  UrlShortenerVisual,
  LearnMateVisual,
  McpGatewayVisual
} from "./ProjectVisuals";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const renderVisual = (type: Project["type"]) => {
    switch (type) {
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
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#141210]/65 backdrop-blur-sm"
        />

        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} Case Study`}
          initial={{ opacity: 0, scale: 0.97, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 16 }}
          transition={{ duration: 0.22 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-white border border-[#E7E1D8] rounded-3xl shadow-[0_30px_90px_rgba(20,18,16,0.22)] overflow-y-auto z-10 flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Sticky Header */}
          <div className="sticky top-0 z-20 flex items-center justify-between px-6 sm:px-8 py-4 bg-white/95 backdrop-blur-md border-b border-[#E7E1D8]">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-[#EA580C]">{project.number}</span>
              <span className="text-[#D6CEC2]">/</span>
              <span className="font-mono text-xs text-[#78716C] uppercase tracking-wider">
                {project.category}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full bg-[#F7F4EF] hover:bg-[#EAE4DC] text-[#57534E] hover:text-[#141210] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 sm:p-8 space-y-7">
            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-semibold text-[#141210] tracking-[-0.03em] mb-2">
                {project.title}
              </h2>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                {project.tagline}
              </p>
            </div>

            {/* Interactive Preview */}
            <div>{renderVisual(project.type)}</div>

            {/* Stack */}
            <div>
              <span className="text-[11px] font-mono text-[#78716C] uppercase tracking-wider block mb-2.5">
                Stack &amp; Tooling
              </span>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#E7E1D8] text-xs font-mono text-[#292524]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Problem & Approach */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E7E1D8]">
                <div className="flex items-center gap-2 text-[#EA580C] text-xs font-mono font-semibold tracking-wider mb-2">
                  <AlertCircle className="w-4 h-4" />
                  <span>PROBLEM</span>
                </div>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E7E1D8]">
                <div className="flex items-center gap-2 text-emerald-700 text-xs font-mono font-semibold tracking-wider mb-2">
                  <Lightbulb className="w-4 h-4" />
                  <span>ENGINEERING APPROACH</span>
                </div>
                <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                  {project.approach}
                </p>
              </div>
            </div>

            {/* Architecture */}
            <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E7E1D8]">
              <div className="flex items-center gap-2 text-[#141210] text-xs font-mono font-semibold tracking-wider mb-2">
                <Layers className="w-4 h-4 text-[#EA580C]" />
                <span>SYSTEM ARCHITECTURE</span>
              </div>
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed mb-4">
                {project.architectureDetails}
              </p>
              {project.architectureDiagram && (
                <pre className="p-4 rounded-xl bg-[#1C1917] text-[11px] font-mono text-[#FAF8F5] overflow-x-auto leading-relaxed">
                  {project.architectureDiagram}
                </pre>
              )}
            </div>

            {/* Features */}
            <div>
              <span className="text-[11px] font-mono text-[#78716C] uppercase tracking-wider block mb-3">
                Key Implementation Details
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.features.map((feat, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E7E1D8]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#EA580C] shrink-0 mt-0.5" />
                    <span className="text-xs text-[#57534E] leading-relaxed">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Challenges & Learnings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E7E1D8]">
                <div className="flex items-center gap-2 text-amber-700 text-xs font-mono font-semibold tracking-wider mb-3">
                  <ShieldAlert className="w-4 h-4" />
                  <span>EDGE CASES &amp; CHALLENGES</span>
                </div>
                <ul className="space-y-2 text-xs text-[#57534E]">
                  {project.challenges.map((c, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-amber-700 font-bold">•</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E7E1D8]">
                <div className="flex items-center gap-2 text-sky-700 text-xs font-mono font-semibold tracking-wider mb-3">
                  <Cpu className="w-4 h-4" />
                  <span>KEY TAKEAWAYS</span>
                </div>
                <ul className="space-y-2 text-xs text-[#57534E]">
                  {project.learnings.map((l, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-sky-700 font-bold">•</span>
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="pt-5 border-t border-[#E7E1D8] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-semibold transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>View GitHub Repository</span>
                </a>

                {project.liveDemo && (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141210] hover:bg-[#292524] text-white text-xs font-semibold transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full bg-[#F4F1EC] hover:bg-[#EAE4DC] text-xs font-semibold text-[#141210] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
