"use client";

import { motion, type MotionProps, type Variants } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

interface RevealProps {
  children: ReactNode;
  className?: string;
  variants?: Variants;
  once?: boolean;
  margin?: string;
}

export function Reveal({
  children,
  className,
  variants = fadeInUp,
  once = true,
  margin = "-80px",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: margin as never });

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MotionWrapperProps extends MotionProps {
  children: ReactNode;
  className?: string;
  as?: keyof HTMLElementTagNameMap;
}

export function Motion({
  children,
  className,
  as = "div",
  ...props
}: MotionWrapperProps) {
  const Component = motion.create(as as keyof HTMLElementTagNameMap);
  return (
    <Component className={className} {...props}>
      {children}
    </Component>
  );
}
