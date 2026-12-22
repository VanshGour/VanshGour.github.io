import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileText, Menu, X, Command } from "lucide-react";

const navItems = [
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" }
];

interface NavbarProps {
  onOpenResume: () => void;
  onOpenCommand: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, onOpenCommand }) => {
  const [activeSection, setActiveSection] = useState("home");
  const [showFloating, setShowFloating] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowFloating(window.scrollY > 420);

      const sections = ["home", "projects", "skills", "experience", "contact"];
      const scrollPosition = window.scrollY + 240;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionEl = document.getElementById(sections[i]);
        if (sectionEl && scrollPosition >= sectionEl.offsetTop) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Floating Sticky Bar after scrolling past Hero */}
      <AnimatePresence>
        {showFloating && (
          <motion.header
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -24, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed top-3 left-0 right-0 z-40 px-4 sm:px-6 pointer-events-none"
          >
            <nav className="pointer-events-auto mx-auto max-w-5xl rounded-full px-4 sm:px-5 py-2 flex items-center justify-between bg-white/92 backdrop-blur-xl border border-[#E7E1D8] shadow-[0_12px_32px_rgba(20,18,16,0.08)]">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#home");
                }}
                className="flex items-center gap-2"
              >
                <span className="w-7 h-7 rounded-full bg-[#EA580C] text-white font-display font-bold text-xs flex items-center justify-center">
                  VG
                </span>
                <span className="font-serif-brand text-xl text-[#141210] tracking-tight leading-none">
                  Vansh Gour
                </span>
              </a>

              <div className="hidden md:flex items-center gap-1">
                {navItems.map((item) => {
                  const isActive = activeSection === item.href.substring(1);
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(item.href);
                      }}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide uppercase transition-colors ${
                        isActive
                          ? "bg-[#141210] text-white"
                          : "text-[#57534E] hover:text-[#141210] hover:bg-[#F3EFE9]"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onOpenCommand}
                  className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#F3EFE9] hover:bg-[#E7E1D8] text-[#57534E] text-[11px] font-mono transition-colors cursor-pointer"
                  title="Command Palette (Ctrl+K)"
                >
                  <Command className="w-3 h-3" />
                  <span>K</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Resume</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="md:hidden p-2 rounded-full bg-[#F3EFE9] text-[#141210] cursor-pointer"
                  aria-label="Toggle navigation menu"
                >
                  {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                </button>
              </div>
            </nav>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-x-4 top-18 z-40 md:hidden rounded-2xl bg-white border border-[#E7E1D8] p-4 shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => scrollTo(item.href)}
                  className="px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#141210] hover:bg-[#F3EFE9] text-left cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="mt-2 flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#EA580C] text-white text-sm font-semibold cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>View Resume</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
