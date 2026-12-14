import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowRight, FileText, Copy, Check, ExternalLink, Layers, Mail } from "lucide-react";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import type { Project } from "../data/projects";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenResume: () => void;
  onSelectProject: (project: Project) => void;
}

interface ActionItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: React.ElementType;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onOpenResume,
  onSelectProject
}) => {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const scrollTo = (id: string) => {
    onClose();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const actions: ActionItem[] = [
    {
      id: "resume",
      group: "Actions",
      label: "Preview & Download Resume",
      hint: "PDF / View",
      icon: FileText,
      run: () => {
        onClose();
        onOpenResume();
      }
    },
    {
      id: "copy-email",
      group: "Actions",
      label: copied ? "Copied vanshgour52@gmail.com" : "Copy Email Address",
      hint: profile.email,
      icon: copied ? Check : Copy,
      run: () => {
        navigator.clipboard.writeText(profile.email);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }
    },
    {
      id: "nav-projects",
      group: "Navigate",
      label: "Selected Work & Case Studies",
      hint: "#projects",
      icon: Layers,
      run: () => scrollTo("projects")
    },
    {
      id: "nav-skills",
      group: "Navigate",
      label: "Technical Stack",
      hint: "#skills",
      icon: ArrowRight,
      run: () => scrollTo("skills")
    },
    {
      id: "nav-experience",
      group: "Navigate",
      label: "Experience & Education",
      hint: "#experience",
      icon: ArrowRight,
      run: () => scrollTo("experience")
    },
    {
      id: "nav-contact",
      group: "Navigate",
      label: "Contact & Direct Message",
      hint: "#contact",
      icon: Mail,
      run: () => scrollTo("contact")
    },
    ...projects.map((p) => ({
      id: `proj-${p.id}`,
      group: "Case Studies",
      label: p.title,
      hint: p.category,
      icon: Layers,
      run: () => {
        onClose();
        onSelectProject(p);
      }
    })),
    {
      id: "ext-github",
      group: "Profiles",
      label: "GitHub — VanshGour",
      hint: "External",
      icon: ExternalLink,
      run: () => {
        window.open(profile.github, "_blank", "noopener,noreferrer");
        onClose();
      }
    },
    {
      id: "ext-leetcode",
      group: "Profiles",
      label: "LeetCode — 150+ Solved",
      hint: "External",
      icon: ExternalLink,
      run: () => {
        window.open(profile.leetcode, "_blank", "noopener,noreferrer");
        onClose();
      }
    },
    {
      id: "ext-linkedin",
      group: "Profiles",
      label: "LinkedIn Profile",
      hint: "External",
      icon: ExternalLink,
      run: () => {
        window.open(profile.linkedin, "_blank", "noopener,noreferrer");
        onClose();
      }
    }
  ];

  const filtered = actions.filter((a) =>
    `${a.label} ${a.hint} ${a.group}`.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-xl rounded-2xl bg-[#0D0D10] border border-white/12 shadow-[0_24px_70px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.08]">
              <Search className="w-4 h-4 text-zinc-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to project, section, resume, or profile..."
                className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 outline-none"
              />
              <kbd className="px-2 py-0.5 rounded bg-white/[0.06] border border-white/10 font-mono text-[10px] text-zinc-400">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-xs font-mono text-zinc-500">
                  No matching commands.
                </div>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.run}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/[0.06] text-left transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon className="w-4 h-4 text-zinc-400 group-hover:text-[#E50914] shrink-0 transition-colors" />
                        <span className="text-sm text-zinc-200 group-hover:text-white truncate">
                          {item.label}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-zinc-500 ml-3 shrink-0">
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
