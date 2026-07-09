"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./section-heading";
import { Reveal, staggerContainer, fadeInUp } from "./animations";

const timeline = [
  { year: "2021", label: "Started BSc IT at Mumbai University" },
  { year: "2024", label: "Completed Google Data Analytics Certificate" },
  { year: "2024", label: "Data Analyst Intern at Cognifyz Technologies" },
  { year: "2024", label: "Graduated from Mumbai University" },
  { year: "2025", label: "Data Analyst Intern at Unified Mentor" },
];

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="About"
          title="From curiosity to clarity."
          description="I believe every dataset tells a story — it just needs someone who knows how to listen."
        />

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <Reveal className="space-y-6">
            <p className="text-lg text-[#6b7280] dark:text-[#9ca3af] leading-relaxed">
              I&apos;m a Data Analyst based in Mumbai with a passion for
              uncovering patterns hidden in raw data. My journey started at
              Mumbai University, where I discovered the power of statistical
              thinking and how it transforms business decisions.
            </p>
            <p className="text-lg text-[#6b7280] dark:text-[#9ca3af] leading-relaxed">
              Through internships at Cognifyz Technologies and Unified Mentor,
              I&apos;ve worked with real-world datasets — from customer churn
              prediction to sales performance dashboards — developing a sharp
              eye for detail and a structured approach to problem-solving.
            </p>
            <p className="text-lg text-[#6b7280] dark:text-[#9ca3af] leading-relaxed">
              My goal is to work with organizations where data drives every
              decision. I thrive in environments that value curiosity,
              precision, and the courage to ask &quot;what does this really
              mean?&quot;
            </p>
          </Reveal>

          <Reveal>
            <div className="relative pl-8 border-l border-[#e5e7eb] dark:border-[#27272a]">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  className="relative pb-8 last:pb-0"
                >
                  <div className="absolute -left-[calc(0.5rem+1px)] top-0 w-2 h-2 rounded-full bg-[#111] dark:bg-[#fafaf8] ring-4 ring-[#fafaf8] dark:ring-[#0f0f0f]" />
                  <span className="text-xs font-medium tracking-widest uppercase text-[#6b7280] dark:text-[#9ca3af]">
                    {item.year}
                  </span>
                  <p className="mt-1 text-[#111] dark:text-[#fafaf8] font-medium">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
