import React from "react";
import { motion } from "framer-motion";
import { skillCategories } from "../data/skills";

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 sm:py-28 border-b border-white/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <span className="font-mono text-xs text-[#E50914] uppercase tracking-widest block mb-2">
            Capabilities
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Technical Stack
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 mt-2 max-w-2xl">
            Backend frameworks, relational and in-memory persistence, modern React frontends, and core computer science fundamentals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="surface-card rounded-2xl p-6 sm:p-7"
            >
              <div className="flex items-baseline justify-between mb-1">
                <h3 className="font-display font-bold text-lg text-white">
                  {category.title}
                </h3>
                <span className="font-mono text-xs text-[#E50914]">{category.number}</span>
              </div>
              <p className="text-xs text-zinc-400 mb-5">{category.subtitle}</p>

              <div className="divide-y divide-white/[0.06] border-t border-white/[0.06]">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
                  >
                    <span className="text-xs sm:text-sm font-medium text-zinc-100">
                      {item.name}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {item.detail}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
