"use client";

import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#e5e7eb] dark:border-[#27272a] py-8 px-6 lg:pb-8 pb-24">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-[#6b7280] dark:text-[#9ca3af]">
          &copy; {new Date().getFullYear()} Sandhya Pal. Designed with intention.
        </p>
        <div className="flex items-center gap-6">
          <Link
            href="https://github.com/sandhya-pal"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#6b7280] dark:text-[#9ca3af] hover:text-[#111] dark:hover:text-[#fafaf8] transition-colors"
          >
            GitHub
          </Link>
          <Link
            href="https://linkedin.com/in/sandhya-pal"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#6b7280] dark:text-[#9ca3af] hover:text-[#111] dark:hover:text-[#fafaf8] transition-colors"
          >
            LinkedIn
          </Link>
          <Link
            href="mailto:sandhyapal@email.com"
            className="text-sm text-[#6b7280] dark:text-[#9ca3af] hover:text-[#111] dark:hover:text-[#fafaf8] transition-colors"
          >
            Email
          </Link>
        </div>
      </div>
    </footer>
  );
}
