"use client";

import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/button";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/animations";
import { projects } from "@/lib/data";

export function ProjectDetail({ id }: { id: string }) {
  const project = projects.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="pt-24">
        <header
          className="py-20 md:py-28 px-6 relative overflow-hidden"
          style={{ backgroundColor: `${project.color}08` }}
        >
          <div className="max-w-4xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <Link
                href="/#projects"
                className="inline-flex items-center gap-1 text-sm text-[#6b7280] dark:text-[#9ca3af] hover:text-[#111] dark:hover:text-[#fafaf8] transition-colors mb-6"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
                Back to Projects
              </Link>

              <p className="text-xs font-medium tracking-[0.15em] uppercase text-[#6b7280] dark:text-[#9ca3af] mb-4">
                {project.subtitle}
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#111] dark:text-[#fafaf8] leading-[1.1] mb-4">
                {project.title}
              </h1>
              <p className="text-lg text-[#6b7280] dark:text-[#9ca3af] max-w-2xl leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap items-center gap-2 mt-6">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-white dark:bg-[#0f0f0f] text-[#6b7280] dark:text-[#9ca3af] border border-[#e5e7eb] dark:border-[#27272a]"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3 mt-8">
                {project.githubUrl && (
                  <Button href={project.githubUrl} variant="secondary" external>
                    View on GitHub
                  </Button>
                )}
                {project.liveUrl && (
                  <Button href={project.liveUrl} external>
                    Live Dashboard
                  </Button>
                )}
              </div>
            </motion.div>
          </div>

          <div
            className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-[0.03] dark:opacity-[0.06]"
            style={{ backgroundColor: project.color, filter: "blur(80px)" }}
          />
        </header>

        <article className="max-w-4xl mx-auto px-6 py-20 space-y-20">
          <ContentBlock label="The Problem" content={project.problem} />
          <ContentBlock label="Business Objective" content={project.businessObjective} />
          <ContentBlock label="Dataset" content={project.dataset} />
          <ContentBlock label="Tools Used" content={project.tools.join(" · ")} />
          <ContentBlock label="Cleaning Process" content={project.cleaningProcess} />
          <ContentBlock label="Exploratory Data Analysis" content={project.eda} />

          <Reveal>
            <Section label="Visualizations">
              <div className="grid sm:grid-cols-2 gap-4">
                {project.visualizations.map((viz, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-4 rounded-xl border border-[#e5e7eb] dark:border-[#27272a] bg-white dark:bg-[#0f0f0f]"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={project.color}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="flex-shrink-0 mt-0.5"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <path d="M3 9h18M9 21V9" />
                    </svg>
                    <span className="text-[#6b7280] dark:text-[#9ca3af] text-sm">
                      {viz}
                    </span>
                  </div>
                ))}
              </div>
            </Section>
          </Reveal>

          <Reveal>
            <Section label="Key Insights">
              <div className="space-y-3">
                {project.keyInsights.map((insight, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-4 rounded-xl border border-[#e5e7eb] dark:border-[#27272a] bg-white dark:bg-[#0f0f0f]"
                  >
                    <span
                      className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold text-white mt-0.5"
                      style={{ backgroundColor: project.color }}
                    >
                      {i + 1}
                    </span>
                    <p className="text-[#6b7280] dark:text-[#9ca3af] text-sm leading-relaxed">
                      {insight}
                    </p>
                  </div>
                ))}
              </div>
            </Section>
          </Reveal>

          <ContentBlock label="Business Impact" content={project.businessImpact} />

          <Reveal>
            <Section label="Recommendations">
              <div className="space-y-3">
                {project.recommendations.map((rec, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-4 rounded-xl border border-[#e5e7eb] dark:border-[#27272a] bg-white dark:bg-[#0f0f0f] hover:border-[#d1d5db] dark:hover:border-[#3f3f46] transition-colors"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={project.color}
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="flex-shrink-0 mt-0.5"
                    >
                      <path d="M9 12l2 2 4-4" />
                      <circle cx="12" cy="12" r="10" />
                    </svg>
                    <p className="text-[#6b7280] dark:text-[#9ca3af] text-sm leading-relaxed">
                      {rec}
                    </p>
                  </div>
                ))}
              </div>
            </Section>
          </Reveal>

          <ContentBlock label="Conclusion" content={project.conclusion} />
        </article>
      </main>
      <Footer />
    </>
  );
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-sm font-medium tracking-[0.15em] uppercase text-[#6b7280] dark:text-[#9ca3af] mb-6">
        {label}
      </h2>
      {children}
    </section>
  );
}

function ContentBlock({ label, content }: { label: string; content: string }) {
  return (
    <Reveal>
      <section>
        <h2 className="text-sm font-medium tracking-[0.15em] uppercase text-[#6b7280] dark:text-[#9ca3af] mb-4">
          {label}
        </h2>
        <p className="text-[#6b7280] dark:text-[#9ca3af] leading-relaxed text-lg">
          {content}
        </p>
      </section>
    </Reveal>
  );
}
