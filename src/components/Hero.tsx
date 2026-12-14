import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, FileText, Code2, Copy, Check, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { profile } from "../data/profile";

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [copied, setCopied] = useState(false);

  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="home" className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 border-b border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.09] text-xs font-mono text-zinc-300 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>{profile.availability}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.05] mb-5">
              {profile.name}
              <span className="block text-zinc-400 font-medium text-2xl sm:text-3xl md:text-4xl mt-2.5 tracking-tight">
                {profile.shortRole}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl mb-4">
              {profile.bio}
            </p>
            <p className="font-mono text-xs text-zinc-500 mb-8">
              {profile.stackLine}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 mb-7">
              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#E50914] hover:bg-[#c80812] text-white text-sm font-medium transition-colors cursor-pointer group"
              >
                <span>Explore Selected Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/12 text-white text-sm font-medium transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#E50914]" />
                <span>View Resume</span>
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-transparent hover:bg-white/[0.04] border border-white/[0.08] text-zinc-300 hover:text-white text-xs font-mono transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-zinc-400" />
                    <span>{profile.email}</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Strip */}
            <div className="flex items-center gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.07] text-xs font-mono text-zinc-300 hover:text-white transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.07] text-xs font-mono text-zinc-300 hover:text-white transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={profile.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.07] text-xs font-mono text-zinc-300 hover:text-white transition-colors"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>LeetCode</span>
              </a>
            </div>
          </motion.div>

          {/* Right Framed Portrait & Engineering Dossier */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="surface-card rounded-2xl p-4 sm:p-5">
              <div className="relative aspect-[4/4.2] w-full rounded-xl overflow-hidden border border-white/[0.08] bg-[#0B0B0D] mb-4">
                <img
                  src="/profile.png"
                  alt="Vansh Gour"
                  className="w-full h-full object-cover object-top"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-zinc-200 bg-black/70 backdrop-blur-md border border-white/10 rounded-lg px-3 py-2">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3 h-3 text-[#E50914]" />
                    {profile.location}
                  </span>
                  <span className="text-zinc-400">Class of 2027</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 block mb-0.5">
                    Degree
                  </span>
                  <span className="font-medium text-white">{profile.education}</span>
                </div>
                <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.06]">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 block mb-0.5">
                    Institute
                  </span>
                  <span className="font-medium text-white">{profile.college}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Clean 4-Column Verification Metrics Strip */}
        <div className="mt-12 sm:mt-16 pt-8 border-t border-white/[0.07] grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {profile.stats.map((stat) => (
            <div key={stat.label} className="p-4 rounded-xl bg-white/[0.015] border border-white/[0.06]">
              <div className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs text-zinc-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
