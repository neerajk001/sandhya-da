"use client";

import { SectionHeading } from "./section-heading";
import { Reveal } from "./animations";
import { experiences } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="Experience"
          title="Where I've applied my skills."
          description="Hands-on experience working with real datasets and delivering actionable business insights."
        />

        <div className="relative">
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-[#e5e7eb] dark:bg-[#27272a]" />

          <div className="space-y-16">
            {experiences.map((exp, i) => (
              <Reveal key={i} className="relative pl-10">
                <div className="absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full border-2 border-[#111] dark:border-[#fafaf8] bg-[#fafaf8] dark:bg-[#0f0f0f]" />

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-4">
                  <h3 className="text-xl font-semibold text-[#111] dark:text-[#fafaf8]">
                    {exp.role}
                  </h3>
                  <span className="text-sm text-[#6b7280] dark:text-[#9ca3af]">
                    {exp.period}
                  </span>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <span className="text-sm font-medium text-[#2563eb]">{exp.company}</span>
                  <span className="text-[#d1d5db] dark:text-[#3f3f46]">·</span>
                  <span className="text-sm text-[#6b7280] dark:text-[#9ca3af]">
                    {exp.location}
                  </span>
                </div>

                <p className="text-[#6b7280] dark:text-[#9ca3af] leading-relaxed mb-4">
                  {exp.description}
                </p>

                <ul className="space-y-2">
                  {exp.achievements.map((achievement, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-3 text-sm text-[#6b7280] dark:text-[#9ca3af]"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        className="mt-0.5 flex-shrink-0 text-[#2563eb]"
                      >
                        <path
                          d="M13.5 4.5L6 12L2.5 8.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
