import React from "react";
import { motion } from "framer-motion";
import { FileText } from "lucide-react";
import { skillCategories } from "../data/skills";
import { profile } from "../data/profile";

interface SkillsProps {
  onOpenResume: () => void;
}

export const Skills: React.FC<SkillsProps> = ({ onOpenResume }) => {
  return (
    <section id="skills" className="py-20 sm:py-28 bg-white border-y border-[#E7E1D8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Narrative + Metrics Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div>
              <span className="font-mono text-xs font-semibold text-[#EA580C] uppercase tracking-widest block mb-2">
                About &amp; Capabilities
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#141210] tracking-tight">
                Technical Stack
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              {profile.bio}
            </p>
            <p className="text-sm text-[#57534E] leading-relaxed">
              {profile.approachNote}
            </p>

            {/* 2x2 Key Metrics */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {profile.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E1D8]"
                >
                  <div className="font-display font-extrabold text-xl sm:text-2xl text-[#141210]">
                    {stat.value}
                  </div>
                  <div className="text-[11px] text-[#57534E] mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141210] hover:bg-[#EA580C] text-white text-xs font-semibold tracking-wide transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Preview &amp; Download Resume</span>
            </button>
          </div>

          {/* Right 4-Category Stack Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {skillCategories.map((category, idx) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="rounded-3xl bg-[#FAF8F5] border border-[#E7E1D8] p-6"
              >
                <div className="flex items-baseline justify-between mb-1">
                  <h3 className="font-display font-bold text-base sm:text-lg text-[#141210]">
                    {category.title}
                  </h3>
                  <span className="font-mono text-xs font-bold text-[#EA580C]">
                    {category.number}
                  </span>
                </div>
                <p className="text-xs text-[#78716C] mb-4">{category.subtitle}</p>

                <div className="divide-y divide-[#E7E1D8] border-t border-[#E7E1D8]">
                  {category.items.map((item) => (
                    <div key={item.name} className="py-2.5">
                      <div className="text-xs font-semibold text-[#141210]">
                        {item.name}
                      </div>
                      <div className="font-mono text-[10px] text-[#78716C] mt-0.5">
                        {item.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
