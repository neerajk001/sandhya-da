"use client";

import { SectionHeading } from "./section-heading";
import { Reveal } from "./animations";
import { education, certificates } from "@/lib/data";

export function Education() {
  return (
    <section id="education" className="py-24 md:py-32 px-6 bg-[#f5f5f4] dark:bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          label="Education"
          title="Foundation of learning."
          description="Academic background that shaped my analytical thinking."
        />

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            {education.map((edu, i) => (
              <Reveal key={i}>
                <div className="rounded-2xl border border-[#e5e7eb] dark:border-[#27272a] bg-white dark:bg-[#0f0f0f] p-6 md:p-8">
                  <span className="text-xs font-medium tracking-wider uppercase text-[#6b7280] dark:text-[#9ca3af]">
                    {edu.year}
                  </span>
                  <h3 className="text-xl font-semibold text-[#111] dark:text-[#fafaf8] mt-2 mb-1">
                    {edu.degree}
                  </h3>
                  <p className="text-[#2563eb] font-medium mb-4">{edu.institution}</p>
                  <ul className="space-y-3">
                    {edu.details.map((detail, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-3 text-sm text-[#6b7280] dark:text-[#9ca3af] leading-relaxed"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="none"
                          className="mt-0.5 flex-shrink-0 text-[#d1d5db] dark:text-[#3f3f46]"
                        >
                          <circle cx="8" cy="8" r="2" fill="currentColor" />
                        </svg>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <div>
            <Reveal>
              <h3 className="text-sm font-medium tracking-[0.15em] uppercase text-[#6b7280] dark:text-[#9ca3af] mb-6">
                Certificates
              </h3>
            </Reveal>
            <div className="grid sm:grid-cols-2 gap-3">
              {certificates.map((cert, i) => (
                <Reveal key={i}>
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block rounded-xl border border-[#e5e7eb] dark:border-[#27272a] bg-white dark:bg-[#0f0f0f] p-5 hover:border-[#d1d5db] dark:hover:border-[#3f3f46] hover:shadow-sm transition-all duration-200"
                    >
                      <p className="text-sm font-medium text-[#111] dark:text-[#fafaf8] mb-1 group-hover:text-[#2563eb] transition-colors">
                        {cert.title}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[#6b7280] dark:text-[#9ca3af]">
                          {cert.issuer}
                        </span>
                        <span className="text-[10px] text-[#6b7280] dark:text-[#9ca3af]">
                          {cert.date}
                        </span>
                      </div>
                    </a>
                  ) : (
                    <div className="rounded-xl border border-[#e5e7eb] dark:border-[#27272a] bg-white dark:bg-[#0f0f0f] p-5">
                      <p className="text-sm font-medium text-[#111] dark:text-[#fafaf8] mb-1">
                        {cert.title}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-[#6b7280] dark:text-[#9ca3af]">
                          {cert.issuer}
                        </span>
                        <span className="text-[10px] text-[#6b7280] dark:text-[#9ca3af]">
                          {cert.date}
                        </span>
                      </div>
                    </div>
                  )}
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
