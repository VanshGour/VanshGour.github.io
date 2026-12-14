import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "../data/projects";
import { X, CheckCircle2, AlertCircle, Lightbulb, Layers, Cpu, ShieldAlert, Lock } from "lucide-react";
import { GithubIcon } from "./Icons";
import {
  TaskSaathiVisual,
  CareerPilotVisual,
  UrlShortenerVisual,
  DpiVisual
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
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
        />

        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} Case Study`}
          initial={{ opacity: 0, scale: 0.97, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 16 }}
          transition={{ duration: 0.22 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-[#0B0B0D] border border-white/12 rounded-2xl shadow-[0_25px_80px_rgba(0,0,0,0.85)] overflow-y-auto z-10 flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Sticky Header */}
          <div className="sticky top-0 z-20 flex items-center justify-between px-6 sm:px-8 py-4 bg-[#0B0B0D]/95 backdrop-blur-md border-b border-white/[0.08]">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-[#E50914]">{project.number}</span>
              <span className="text-zinc-700">/</span>
              <span className="font-mono text-xs text-zinc-400 uppercase tracking-wider">
                {project.category}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] text-zinc-400 hover:text-white border border-white/10 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 sm:p-8 space-y-7">
            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white mb-2">
                {project.title}
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {project.tagline}
              </p>
            </div>

            {/* Interactive Preview */}
            <div>{renderVisual(project.type)}</div>

            {/* Stack */}
            <div>
              <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block mb-2.5">
                Stack &amp; Tooling
              </span>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/10 text-xs font-mono text-zinc-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Problem & Approach */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.07]">
                <div className="flex items-center gap-2 text-[#E50914] text-xs font-mono font-semibold tracking-wider mb-2">
                  <AlertCircle className="w-4 h-4" />
                  <span>PROBLEM</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.07]">
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono font-semibold tracking-wider mb-2">
                  <Lightbulb className="w-4 h-4" />
                  <span>ENGINEERING APPROACH</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {project.approach}
                </p>
              </div>
            </div>

            {/* Architecture */}
            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.07]">
              <div className="flex items-center gap-2 text-white text-xs font-mono font-semibold tracking-wider mb-2">
                <Layers className="w-4 h-4 text-[#E50914]" />
                <span>SYSTEM ARCHITECTURE</span>
              </div>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-4">
                {project.architectureDetails}
              </p>
              {project.architectureDiagram && (
                <pre className="p-4 rounded-lg bg-black/70 border border-white/[0.07] text-[11px] font-mono text-zinc-200 overflow-x-auto leading-relaxed">
                  {project.architectureDiagram}
                </pre>
              )}
            </div>

            {/* Features */}
            <div>
              <span className="text-[11px] font-mono text-zinc-400 uppercase tracking-wider block mb-3">
                Key Implementation Details
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.features.map((feat, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#E50914] shrink-0 mt-0.5" />
                    <span className="text-xs text-zinc-300 leading-relaxed">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Challenges & Learnings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.07]">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-mono font-semibold tracking-wider mb-3">
                  <ShieldAlert className="w-4 h-4" />
                  <span>EDGE CASES &amp; CHALLENGES</span>
                </div>
                <ul className="space-y-2 text-xs text-zinc-300">
                  {project.challenges.map((c, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-amber-400">•</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.07]">
                <div className="flex items-center gap-2 text-sky-400 text-xs font-mono font-semibold tracking-wider mb-3">
                  <Cpu className="w-4 h-4" />
                  <span>KEY TAKEAWAYS</span>
                </div>
                <ul className="space-y-2 text-xs text-zinc-300">
                  {project.learnings.map((l, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-sky-400">•</span>
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#E50914] hover:bg-[#c80812] text-white text-xs font-medium transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>View GitHub Repository</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-zinc-400">
                  <Lock className="w-3.5 h-3.5" />
                  <span>{project.repoStatus || "Private Repository"}</span>
                </span>
              )}

              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-xs font-medium text-white transition-colors cursor-pointer"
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
