import Link from "next/link";
import type { ReactNode } from "react";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

const variants = {
  primary:
    "bg-[#111] text-[#fafaf8] hover:bg-[#1a1a1a] hover:-translate-y-0.5 hover:shadow-lg dark:bg-[#fafaf8] dark:text-[#111] dark:hover:bg-[#e5e5e5]",
  secondary:
    "border border-[#e5e7eb] text-[#111] hover:bg-[#f5f5f4] hover:border-[#d1d5db] dark:border-[#27272a] dark:text-[#fafaf8] dark:hover:bg-[#1a1a1a]",
  ghost:
    "text-[#6b7280] hover:text-[#111] hover:bg-[#f5f5f4] dark:text-[#9ca3af] dark:hover:text-[#fafaf8] dark:hover:bg-[#1a1a1a]",
};

const sizes = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

interface ButtonProps {
  children: ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  href?: string;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  external?: boolean;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className = "",
  onClick,
  type = "button",
  disabled,
  external,
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
