import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award, Users, ArrowUpRight, Code2 } from "lucide-react";
import { experiences } from "../data/experience";
import { educationList } from "../data/education";
import { profile } from "../data/profile";
import { GithubIcon, LinkedinIcon } from "./Icons";

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <span className="font-mono text-xs font-semibold text-[#EA580C] uppercase tracking-widest block mb-2">
            Background
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#141210] tracking-tight">
            Education, Leadership &amp; Certifications
          </h2>
          <p className="text-sm sm:text-base text-[#57534E] mt-2 max-w-2xl">
            Academic foundations in Data Science paired with campus developer communities, operational leadership, and problem-solving practice.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 5 Columns: Education + Verified Profiles */}
          <div className="lg:col-span-5 space-y-5">
            {educationList.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="editorial-card rounded-3xl p-6"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-[#EA580C] shrink-0" />
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#78716C]">
                      Education
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[#78716C]">{edu.period}</span>
                </div>

                <h3 className="font-display font-bold text-lg text-[#141210]">{edu.degree}</h3>
                <p className="text-sm text-[#57534E] mt-0.5">{edu.institute}</p>

                <div className="mt-3 inline-flex items-center px-3 py-1 rounded-full bg-[#FFF4ED] border border-[#FED7AA] font-mono text-xs font-semibold text-[#C2410C]">
                  {edu.score}
                </div>

                {edu.coursework && (
                  <div className="mt-4 pt-4 border-t border-[#E7E1D8]">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#78716C] block mb-2">
                      Relevant Coursework
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="px-2.5 py-0.5 rounded-full bg-[#F7F4EF] border border-[#E7E1D8] text-[11px] text-[#57534E]"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}

            {/* Profiles Card */}
            <div className="editorial-card rounded-3xl p-6">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#78716C] block mb-3">
                Verified Profiles &amp; Languages
              </span>
              <div className="space-y-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF8F5] hover:bg-[#F3EFE9] border border-[#E7E1D8] transition-colors group"
                >
                  <div className="flex items-center gap-2.5 text-xs font-medium text-[#141210]">
                    <GithubIcon className="w-4 h-4 text-[#57534E] group-hover:text-[#141210]" />
                    <span>github.com/VanshGour</span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#78716C] group-hover:text-[#EA580C]" />
                </a>

                <a
                  href={profile.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF8F5] hover:bg-[#F3EFE9] border border-[#E7E1D8] transition-colors group"
                >
                  <div className="flex items-center gap-2.5 text-xs font-medium text-[#141210]">
                    <Code2 className="w-4 h-4 text-[#57534E] group-hover:text-[#141210]" />
                    <span>LeetCode · 150+ Solved</span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#78716C] group-hover:text-[#EA580C]" />
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF8F5] hover:bg-[#F3EFE9] border border-[#E7E1D8] transition-colors group"
                >
                  <div className="flex items-center gap-2.5 text-xs font-medium text-[#141210]">
                    <LinkedinIcon className="w-4 h-4 text-[#57534E] group-hover:text-[#141210]" />
                    <span>LinkedIn · Vansh Gour</span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#78716C] group-hover:text-[#EA580C]" />
                </a>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E7E1D8] flex items-center justify-between text-xs font-mono text-[#78716C]">
                <span>Languages</span>
                <span className="text-[#141210] font-medium">{profile.languages.join(" · ")}</span>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Leadership & Certifications */}
          <div className="lg:col-span-7 space-y-5">
            {experiences.map((item, idx) => {
              const Icon = item.kind === "Certification" ? Award : Users;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="editorial-card rounded-3xl p-6 sm:p-7"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3 pb-3 border-b border-[#E7E1D8]">
                    <div>
                      <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#EA580C] uppercase tracking-wider mb-1">
                        <Icon className="w-3.5 h-3.5" />
                        <span>{item.kind}</span>
                      </div>
                      <h3 className="font-display font-bold text-lg text-[#141210]">
                        {item.role}
                      </h3>
                      <p className="text-xs text-[#57534E]">
                        {item.organization} · {item.location}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] text-[#78716C]">{item.period}</span>
                  </div>

                  <p className="text-sm text-[#57534E] leading-relaxed mb-4">
                    {item.description}
                  </p>

                  <ul className="space-y-1.5 mb-4">
                    {item.highlights.map((h) => (
                      <li key={h} className="text-xs text-[#57534E] flex items-start gap-2">
                        <span className="text-[#EA580C] font-bold mt-0.5">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full bg-[#F7F4EF] border border-[#E7E1D8] font-mono text-[10px] text-[#57534E]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
