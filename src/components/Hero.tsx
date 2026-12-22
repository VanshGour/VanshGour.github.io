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
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" }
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
      <div className="relative mx-auto max-w-[1380px] rounded-[28px] sm:rounded-[34px] bg-gradient-to-br from-[#BD3A03] via-[#E24E09] to-[#F47216] overflow-hidden shadow-[0_30px_80px_rgba(194,65,12,0.2)]">
        {/* Subtle Organic Background Arcs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-[14%] w-[480px] h-[480px] rounded-full bg-[#C2410C]/40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 left-[18%] w-[420px] h-[420px] rounded-full bg-[#FB923C]/28"
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-12 min-h-[640px] lg:min-h-[690px]">
          {/* ─── LEFT WARM ORANGE PANEL ─── */}
          <div className="lg:col-span-6 relative z-10 flex flex-col justify-between p-7 sm:p-10 lg:p-12 text-white">
            {/* Brand Wordmark */}
            <div className="flex items-center justify-between">
              <a href="#home" className="inline-flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-white/15 border border-white/25 text-white text-xs font-semibold flex items-center justify-center">
                  VG
                </span>
                <span className="text-base sm:text-lg font-semibold tracking-tight text-white">
                  Vansh Gour
                </span>
              </a>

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

            {/* Crisp Editorial Headline & Value Prop */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="my-10 lg:my-auto max-w-[350px]"
            >
              <h1 className="font-display font-bold text-white text-[44px] sm:text-[56px] xl:text-[64px] leading-[1.02] tracking-[-0.04em] mb-5">
                Software
                <br />
                Engineer.
              </h1>

              <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-[310px] mb-7">
                Building high-throughput Java &amp; Python backends, local RAG pipelines, and full-stack web software.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollTo("#projects")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#FAF8F5] text-[#141210] text-xs font-semibold shadow-[0_10px_24px_rgba(0,0,0,0.14)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
                >
                  <span>View Projects</span>
                  <ArrowUpRight className="w-4 h-4 text-[#EA580C]" />
                </button>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black/20 hover:bg-black/30 border border-white/25 text-white text-xs font-medium transition-colors cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Resume</span>
                </button>
              </div>
            </motion.div>

            {/* Bottom-left stack & academic anchor */}
            <div className="pt-4">
              <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                {["Java", "Python", "Redis", "React"].map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-full bg-black/20 border border-white/15 text-white text-[11px] font-medium"
                  >
                    {tech}
                  </span>
                ))}
                <span className="px-2.5 py-1 rounded-full bg-white text-[#C2410C] font-mono text-[11px] font-semibold">
                  150+ LC
                </span>
              </div>
              <p className="text-xs text-white/85 leading-relaxed">
                B.Tech Data Science · IPS Academy, Indore · CGPA 7.95/10
              </p>
            </div>
          </div>

          {/* ─── RIGHT NESTED WHITE PANEL ─── */}
          <div className="lg:col-span-6 p-2.5 sm:p-4 lg:py-3.5 lg:pr-3.5 lg:pl-0 flex">
            <div className="relative w-full rounded-[24px] sm:rounded-[28px] bg-white text-[#141210] p-6 sm:p-8 lg:p-10 flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
              {/* Top-right Clean Navigation */}
              <div className="hidden lg:flex items-center justify-end gap-6">
                <nav className="flex items-center gap-6">
                  {topLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(link.href);
                      }}
                      className="text-xs font-medium text-[#57534E] hover:text-[#141210] transition-colors"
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
                  className="w-9 h-9 rounded-full bg-[#F4F1EC] hover:bg-[#EAE4DC] text-[#141210] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Menu className="w-4 h-4" />
                </button>
              </div>

              {/* Mobile Portrait Card */}
              <div className="lg:hidden flex items-center gap-4 pb-5 mb-5 border-b border-[#EAE4DC]">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-b from-[#EA580C] to-[#C2410C] overflow-hidden shrink-0">
                  <img
                    src="/profile-cutout.png"
                    alt="Vansh Gour"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#78716C] mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EA580C]" />
                    <span>Open to Software Engineer roles</span>
                  </div>
                  <h2 className="font-semibold text-base text-[#141210] leading-snug">
                    Graduating June 2027
                  </h2>
                  <p className="text-xs text-[#57534E] mt-1">
                    Java · Spring Boot · Python · FastAPI · React · Redis
                  </p>
                </div>
              </div>

              {/* Mid-right Availability & Links */}
              <div className="hidden lg:flex flex-col items-start lg:pl-[46%] my-auto py-8">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#78716C] mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#EA580C]" />
                  <span>Open to opportunities</span>
                </div>

                <h2 className="font-semibold text-xl xl:text-2xl text-[#141210] leading-snug tracking-tight mb-2.5">
                  Software Engineer
                  <br />
                  (Class of 2027)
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
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F4F1EC] hover:bg-[#EAE4DC] text-xs font-medium text-[#141210] transition-colors cursor-pointer"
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

              {/* Bottom-right Highlight Card */}
              <div className="relative z-30 lg:ml-auto lg:w-[56%] rounded-2xl bg-[#F4F2EE] border border-[#E8E3DC] p-5">
                <Quote className="w-4 h-4 text-[#EA580C] fill-[#EA580C] mb-2.5" />
                <p className="text-xs sm:text-[13px] text-[#292524] leading-relaxed mb-4">
                  Engineered sub-20ms p95 redirects with multi-tier Redis Cache-Aside, cutting database query load by 85%+.
                </p>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-[#141210]">
                      Vansh Gour
                    </div>
                    <div className="text-[11px] text-[#78716C]">
                      Indore, India · B.Tech &apos;27
                    </div>
                  </div>
                  <img
                    src="/profile.png"
                    alt="Vansh Gour"
                    className="w-9 h-9 rounded-full object-cover object-top border border-[#D6CEC2]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ─── CENTER OVERLAPPING PORTRAIT BREAKING THE SEAM (DESKTOP) ─── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="hidden lg:flex pointer-events-none absolute bottom-0 left-[48.5%] -translate-x-1/2 z-20 w-[390px] xl:w-[435px] items-end justify-center"
          >
            <img
              src="/profile-cutout.png"
              alt="Vansh Gour — Software Engineer"
              className="w-full h-auto max-h-[545px] object-contain object-bottom drop-shadow-[0_24px_38px_rgba(20,18,16,0.28)]"
              loading="eager"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
