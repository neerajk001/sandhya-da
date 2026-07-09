"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./section-heading";
import { Reveal, staggerContainer, fadeInUp } from "./animations";
import { skills } from "@/lib/data";

const categoryLabels: Record<string, string> = {
  languages: "Languages",
  tools: "Tools & Platforms",
  concepts: "Concepts",
};

const skillIcons: Record<string, string> = {
  SQL: "database",
  Python: "code",
  "Power BI": "bar-chart",
  Tableau: "pie-chart",
  Excel: "grid",
  Pandas: "table",
  NumPy: "cpu",
  Matplotlib: "trending-up",
  Seaborn: "activity",
  Jupyter: "book-open",
  Statistics: "sigma",
  "Data Cleaning": "sparkles",
  "Data Visualization": "eye",
  EDA: "search",
  "Machine Learning": "brain",
};

function SkillIcon({ name }: { name: string }) {
  const icon = skillIcons[name] || "circle";

  return (
    <div className="w-8 h-8 rounded-lg bg-[#f5f5f4] dark:bg-[#1a1a1a] flex items-center justify-center text-[#6b7280] dark:text-[#9ca3af] flex-shrink-0">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {icon === "database" && <><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></>}
        {icon === "code" && <><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></>}
        {icon === "bar-chart" && <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>}
        {icon === "pie-chart" && <><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></>}
        {icon === "grid" && <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></>}
        {icon === "table" && <><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/></>}
        {icon === "cpu" && <><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></>}
        {icon === "trending-up" && <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></>}
        {icon === "activity" && <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>}
        {icon === "book-open" && <><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></>}
        {icon === "sigma" && <><path d="M18 22V4l-12 8h12"/></>}
        {icon === "sparkles" && <><path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5z"/></>}
        {icon === "eye" && <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>}
        {icon === "search" && <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>}
        {icon === "brain" && <><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M19.938 10.5a4 4 0 0 1 .585.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M19.967 17.484A4 4 0 0 1 18 18"/></>}
        {icon === "circle" && <circle cx="12" cy="12" r="8"/>}
      </svg>
    </div>
  );
}

export function Skills() {
  const categories = Array.from(new Set(skills.map((s) => s.category)));

  return (
    <section id="skills" className="py-24 md:py-32 px-6 bg-[#f5f5f4] dark:bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="Skills"
          title="Tools of the trade."
          description="Technologies and concepts I use every day to transform raw data into meaningful insights."
        />

        <div className="space-y-16">
          {categories.map((category) => {
            const categorySkills = skills.filter((s) => s.category === category);
            return (
              <Reveal key={category}>
                <h3 className="text-sm font-medium tracking-[0.15em] uppercase text-[#6b7280] dark:text-[#9ca3af] mb-6">
                  {categoryLabels[category] || category}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {categorySkills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-[#0f0f0f] border border-[#e5e7eb] dark:border-[#1f1f1f] hover:border-[#d1d5db] dark:hover:border-[#27272a] hover:shadow-sm transition-all duration-200"
                    >
                      <SkillIcon name={skill.name} />
                      <span className="text-sm font-medium text-[#111] dark:text-[#fafaf8]">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
