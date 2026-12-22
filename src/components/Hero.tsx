import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, FileText, Menu, Quote, Code2, Copy, Check } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { profile } from "../data/profile";

interface HeroProps {
  onOpenResume: () => void;
  onOpenCommand: () => void;
}

const topLinks = [
  { label: "WORK", href: "#projects" },
  { label: "SKILLS", href: "#skills" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "CONTACT", href: "#contact" }
];

export const Hero: React.FC<HeroProps> = ({ onOpenResume, onOpenCommand }) => {
  const [copied, setCopied] = useState(false);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="home" className="bg-[#FAF8F5] p-2.5 sm:p-4 lg:p-5">
      {/* Main Split Editorial Frame */}
      <div className="relative mx-auto max-w-[1380px] rounded-[28px] sm:rounded-[34px] bg-gradient-to-br from-[#BD3A03] via-[#E24E09] to-[#F47216] overflow-hidden shadow-[0_30px_80px_rgba(194,65,12,0.22)]">
        {/* Subtle Organic Geometric Background Arcs (matching reference composition) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-[14%] w-[480px] h-[480px] rounded-full bg-[#C2410C]/45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 left-[18%] w-[420px] h-[420px] rounded-full bg-[#FB923C]/30"
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 min-h-[640px] lg:min-h-[700px]">
          {/* ─── LEFT WARM ORANGE PANEL ─── */}
          <div className="lg:col-span-6 relative z-10 flex flex-col justify-between p-7 sm:p-10 lg:p-12 text-white">
            {/* Top-left editorial brand mark */}
            <div className="flex items-center justify-between">
              <a href="#home" className="inline-flex items-center gap-2.5 group">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-white"
                  aria-hidden="true"
                >
                  <path
                    d="M4 6L10.5 18L16.5 7.5M14 14L20 18"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="font-serif-brand text-2xl sm:text-[26px] tracking-tight text-white">
                  Vansh Gour
                </span>
              </a>

              {/* Mobile quick resume & menu */}
              <div className="flex lg:hidden items-center gap-2">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="px-3.5 py-1.5 rounded-full bg-white text-[#141210] text-xs font-semibold cursor-pointer"
                >
                  Resume
                </button>
                <button
                  type="button"
                  onClick={onOpenCommand}
                  aria-label="Open quick navigation menu"
                  className="w-8 h-8 rounded-full bg-white/15 text-white flex items-center justify-center cursor-pointer"
                >
                  <Menu className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Center Condensed Headline + Tagline + Pill CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="my-10 lg:my-auto max-w-[360px]"
            >
              <h1 className="font-condensed font-bold uppercase text-white text-[80px] sm:text-[100px] xl:text-[118px] leading-[0.86] tracking-[-0.02em] mb-6 select-none">
                BUILD.
              </h1>

              <p className="text-base sm:text-lg text-white/95 font-medium leading-snug max-w-[290px] mb-7">
                Backends that scale.
                <br />
                Software built with care.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollTo("#projects")}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white hover:bg-[#FAF8F5] text-[#141210] text-xs font-bold tracking-wider uppercase shadow-[0_12px_30px_rgba(0,0,0,0.16)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                >
                  <span>VIEW WORK</span>
                  <ArrowUpRight className="w-4 h-4 text-[#EA580C]" />
                </button>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-black/20 hover:bg-black/30 border border-white/25 text-white text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>RESUME</span>
                </button>
              </div>
            </motion.div>

            {/* Bottom-left stack proof badges */}
            <div className="pt-4">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {["Java", "Python", "Redis", "React"].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-full bg-[#1C1917]/90 border border-white/15 text-white font-mono text-[11px] font-medium shadow-xs"
                  >
                    {tech}
                  </span>
                ))}
                <span className="px-3 py-1.5 rounded-full bg-white text-[#EA580C] font-mono text-[11px] font-bold shadow-xs">
                  150+ LC
                </span>
              </div>
              <p className="text-xs text-white/90 leading-relaxed max-w-[290px]">
                B.Tech Data Science · IPS Academy, Indore
                <br />
                CGPA 7.95/10 · Graduating Jun 2027
              </p>
            </div>
          </div>

          {/* ─── RIGHT NESTED WHITE PANEL ─── */}
          <div className="lg:col-span-6 p-2.5 sm:p-4 lg:py-3.5 lg:pr-3.5 lg:pl-0 flex">
            <div className="relative w-full rounded-[24px] sm:rounded-[28px] bg-white text-[#141210] p-6 sm:p-8 lg:p-10 flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
              {/* Top-right Navigation inside white card */}
              <div className="hidden lg:flex items-center justify-end gap-7">
                <nav className="flex items-center gap-6">
                  {topLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(link.href);
                      }}
                      className="text-[11px] font-semibold tracking-[0.14em] text-[#57534E] hover:text-[#141210] transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>

                <button
                  type="button"
                  onClick={onOpenCommand}
                  aria-label="Open quick navigation menu"
                  title="Quick Jump (Ctrl+K)"
                  className="w-10 h-10 rounded-full bg-[#F4F1EC] hover:bg-[#EAE4DC] text-[#141210] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Menu className="w-4 h-4" />
                </button>
              </div>

              {/* Mobile portrait preview so mobile keeps strong human identity */}
              <div className="lg:hidden flex items-center gap-4 pb-5 mb-5 border-b border-[#EAE4DC]">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-b from-[#EA580C] to-[#C2410C] overflow-hidden shrink-0">
                  <img
                    src="/profile-cutout.png"
                    alt="Vansh Gour"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-[#78716C] mb-1">
                    <span>Available For</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EA580C]" />
                  </div>
                  <h2 className="font-display font-bold text-lg text-[#141210] leading-tight">
                    Software Engineer Roles
                  </h2>
                  <p className="text-xs text-[#57534E] mt-1">
                    Java · Spring Boot · Python · FastAPI · React · Redis
                  </p>
                </div>
              </div>

              {/* Mid-right Availability & Direct Actions (pushed right to leave room for portrait seam) */}
              <div className="hidden lg:flex flex-col items-start lg:pl-[46%] my-auto py-8">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.14em] uppercase text-[#78716C] mb-2">
                  <span>AVAILABLE FOR</span>
                  <span className="w-2 h-2 rounded-full bg-[#EA580C]" />
                </div>

                <h2 className="font-display font-bold text-2xl xl:text-[28px] text-[#141210] leading-[1.15] tracking-tight mb-3">
                  Software Engineer
                  <br />
                  Roles
                </h2>

                <p className="text-xs text-[#57534E] leading-relaxed mb-4">
                  Java, Python, Spring Boot, FastAPI, React, PostgreSQL &amp; Redis.
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-[#F4F1EC] hover:bg-[#141210] text-[#141210] hover:text-white transition-colors"
                    aria-label="GitHub"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-[#F4F1EC] hover:bg-[#141210] text-[#141210] hover:text-white transition-colors"
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={profile.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-[#F4F1EC] hover:bg-[#141210] text-[#141210] hover:text-white transition-colors"
                    aria-label="LeetCode"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F4F1EC] hover:bg-[#EAE4DC] text-[11px] font-mono text-[#141210] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 text-[#EA580C]" />
                        <span>Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Bottom-right Highlight Card (mirrors warm-gray card in reference) */}
              <div className="relative z-30 lg:ml-auto lg:w-[56%] rounded-2xl bg-[#F4F2EE] border border-[#E8E3DC] p-5">
                <Quote className="w-5 h-5 text-[#EA580C] fill-[#EA580C] mb-2.5" />
                <p className="text-xs sm:text-[13px] text-[#292524] leading-relaxed mb-4">
                  Engineered sub-20ms p95 redirects with multi-tier Redis Cache-Aside, cutting database query load by 85%+.
                </p>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-bold tracking-wider uppercase text-[#141210]">
                      VANSH GOUR
                    </div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#78716C]">
                      CLASS OF 2027 · INDORE
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#EA580C] to-[#9A3412] overflow-hidden border border-[#D6CEC2] shrink-0">
                    <img
                      src="/profile-cutout.png"
                      alt="Vansh Gour"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ─── CENTER OVERLAPPING PORTRAIT BREAKING THE SEAM (DESKTOP) ─── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="hidden lg:flex pointer-events-none absolute bottom-0 left-[48.5%] -translate-x-1/2 z-20 w-[385px] xl:w-[425px] items-end justify-center"
          >
            <img
              src="/profile-cutout.png"
              alt="Vansh Gour — Software Engineer"
              className="w-full h-auto max-h-[555px] object-contain object-bottom drop-shadow-[0_24px_38px_rgba(20,18,16,0.28)]"
              loading="eager"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
