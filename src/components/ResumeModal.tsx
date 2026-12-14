import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "../data/profile";
import { educationList } from "../data/education";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKey);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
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
            aria-label="Resume Preview"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-[#0B0B0D] border border-white/12 shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            {/* Header Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-white/[0.08] bg-[#0F0F12]">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#E50914] uppercase tracking-wider font-semibold">
                  Curriculum Vitae
                </span>
                <span className="text-xs font-mono text-zinc-500 hidden sm:inline">
                  Vansh_Gour_Resume.pdf
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={profile.resume}
                  download="Vansh_Gour_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#E50914] hover:bg-[#c80812] text-white text-xs font-medium transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-zinc-200 text-xs font-medium transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Open Tab</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Structured Resume Document */}
            <div className="overflow-y-auto p-6 sm:p-10 space-y-7 text-zinc-300 text-sm">
              {/* Top Identity */}
              <div className="pb-6 border-b border-white/[0.08]">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {profile.name}
                </h2>
                <p className="text-sm font-medium text-[#E50914] mt-1">
                  {profile.role}
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-3 text-xs font-mono text-zinc-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                    {profile.location}
                  </span>
                  <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1.5 hover:text-white">
                    <Mail className="w-3.5 h-3.5 text-zinc-500" />
                    {profile.email}
                  </a>
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-zinc-500" />
                    {profile.phone}
                  </span>
                </div>
              </div>

              {/* Summary */}
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-zinc-400 mb-2">
                  Summary
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {profile.bio} {profile.approachNote}
                </p>
              </div>

              {/* Technical Skills */}
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-zinc-400 mb-3">
                  Technical Skills
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                    <span className="text-white font-semibold block mb-1">Languages &amp; Frontend</span>
                    <span className="text-zinc-400">Java, Python, SQL, JavaScript, HTML/CSS, React, Tailwind CSS</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                    <span className="text-white font-semibold block mb-1">Backend &amp; Security</span>
                    <span className="text-zinc-400">Spring Boot, FastAPI, REST APIs, Spring Security, JWT, Bcrypt</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                    <span className="text-white font-semibold block mb-1">Databases &amp; In-Memory</span>
                    <span className="text-zinc-400">PostgreSQL (SQLAlchemy), Redis (Cache-Aside, Lua Rate Limiting)</span>
                  </div>
                  <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                    <span className="text-white font-semibold block mb-1">Tools, DevOps &amp; Core CS</span>
                    <span className="text-zinc-400">Docker, Git, GitHub, Postman, Maven, JUnit, OOP, Computer Network, OS</span>
                  </div>
                </div>
              </div>

              {/* Resume Projects */}
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-widest text-zinc-400 mb-3">
                  Projects
                </h3>
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                      <h4 className="font-display font-semibold text-white text-sm">
                        CareerPilot AI – Full-Stack AI Career Platform
                      </h4>
                      <a
                        href="https://github.com/VanshGour/CareerPilot-AI"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[11px] text-[#E50914] hover:underline"
                      >
                        github.com/VanshGour/CareerPilot-AI
                      </a>
                    </div>
                    <ul className="space-y-1 text-xs text-zinc-300">
                      <li>• Architected a full-stack career platform using FastAPI (REST APIs) and React, featuring an automated ATS resume scorer, AI bullet rewriter, and job application tracker.</li>
                      <li>• Integrated LLM APIs (Groq) with structured prompt engineering to generate real-time resume feedback and simulate interactive interview questions.</li>
                      <li>• Designed relational models in PostgreSQL (SQLAlchemy), secured auth with stateless JWT + Bcrypt, and containerized with Docker; tested endpoints via Postman.</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                      <h4 className="font-display font-semibold text-white text-sm">
                        Distributed URL Shortener with Redis Caching
                      </h4>
                      <a
                        href="https://github.com/VanshGour/url-shortener"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[11px] text-[#E50914] hover:underline"
                      >
                        github.com/VanshGour/url-shortener
                      </a>
                    </div>
                    <ul className="space-y-1 text-xs text-zinc-300">
                      <li>• Engineered a high-performance URL shortener in Java &amp; Spring Boot, handling high-throughput redirect traffic with sub-20ms p95 latency.</li>
                      <li>• Implemented a multi-tier Redis Cache-Aside pattern with connection pooling, cutting database query load by 85%+.</li>
                      <li>• Designed collision-free Base62 PostgreSQL mapping, atomic Redis Lua IP rate limiting, JUnit unit/integration tests, and Docker deployment.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Education & Activities */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-widest text-zinc-400 mb-2.5">
                    Education
                  </h3>
                  <div className="space-y-2.5">
                    {educationList.map((edu) => (
                      <div key={edu.id} className="p-3.5 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-semibold text-white text-xs">{edu.degree}</span>
                          <span className="font-mono text-[11px] text-zinc-400">{edu.period}</span>
                        </div>
                        <p className="text-xs text-zinc-400 mt-0.5">{edu.institute}</p>
                        <p className="text-[11px] font-mono text-[#E50914] mt-1">{edu.score}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-widest text-zinc-400 mb-2.5">
                    Certifications &amp; Activities
                  </h3>
                  <ul className="space-y-2 text-xs text-zinc-300 p-3.5 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                    <li>• Certifications: Java Software Engineering and OOP Specialization (42 hours) – Core Java, Multithreading, JVM</li>
                    <li>• Leadership: Web Developer, GDG On Campus Indore; Logistics Head, TedXIPSA Indore</li>
                    <li>• DSA: 150+ LeetCode problems solved</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
