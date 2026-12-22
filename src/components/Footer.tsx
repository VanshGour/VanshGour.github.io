import React from "react";
import { profile } from "../data/profile";
import { Code2, ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E7E1D8] bg-[#FAF8F5] py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#EA580C] text-white flex items-center justify-center font-display font-bold text-xs">
            VG
          </div>
          <span className="text-xs font-mono text-[#57534E]">
            © {year} {profile.name} · {profile.college}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-full bg-white hover:bg-[#141210] border border-[#E7E1D8] text-[#57534E] hover:text-white transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-full bg-white hover:bg-[#141210] border border-[#E7E1D8] text-[#57534E] hover:text-white transition-colors"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href={profile.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            className="p-2 rounded-full bg-white hover:bg-[#141210] border border-[#E7E1D8] text-[#57534E] hover:text-white transition-colors"
          >
            <Code2 className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="p-2 rounded-full bg-white hover:bg-[#EA580C] border border-[#E7E1D8] text-[#57534E] hover:text-white transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
