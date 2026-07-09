"use client";

import { motion } from "framer-motion";
import { Button } from "./button";
import { DataVizBackground } from "./data-viz-background";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <DataVizBackground />

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <p className="text-sm font-medium tracking-[0.15em] uppercase text-[#6b7280] dark:text-[#9ca3af] mb-6">
            Data Analyst
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-[#111] dark:text-[#fafaf8] leading-[1.05] mb-6"
        >
          Sandhya Pal
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-lg sm:text-xl text-[#6b7280] dark:text-[#9ca3af] max-w-xl mx-auto leading-relaxed mb-12"
        >
          Turning complex data into clear, actionable insights. 
          I help businesses make informed decisions through 
          thoughtful analysis and compelling visualizations.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Button href="#projects" size="lg">
            View Projects
          </Button>
          <Button href="/resume.pdf" variant="secondary" size="lg" external>
            Download Resume
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-5 h-8 rounded-full border border-[#d1d5db] dark:border-[#3f3f46] flex items-start justify-center p-1">
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-1 rounded-full bg-[#6b7280] dark:bg-[#9ca3af]"
          />
        </div>
      </motion.div>
    </section>
  );
}
