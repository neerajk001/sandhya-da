"use client";

import { useEffect, useRef } from "react";

function Bar({
  height,
  delay,
  left,
  width = 2,
}: {
  height: number;
  delay: number;
  left: number;
  width?: number;
}) {
  return (
    <div
      className="absolute bottom-0 rounded-full transition-all duration-1000 ease-out opacity-[0.06] dark:opacity-[0.08] bg-[#2563eb]"
      style={{
        left: `${left}%`,
        width: `${width}px`,
        height: "0%",
        animation: `growBar 1.2s ${delay}s cubic-bezier(0.25, 0.1, 0.25, 1) forwards`,
        animationFillMode: "forwards",
      }}
      data-height={height}
    />
  );
}

function Dot({
  top,
  left,
  delay,
  size = 3,
}: {
  top: number;
  left: number;
  delay: number;
  size?: number;
}) {
  return (
    <div
      className="absolute rounded-full bg-[#2563eb]/[0.05] dark:bg-[#2563eb]/[0.08]"
      style={{
        top: `${top}%`,
        left: `${left}%`,
        width: size,
        height: size,
        opacity: 0,
        animation: `fadeInDot 0.8s ${delay}s ease-out forwards`,
      }}
    />
  );
}

function Line({
  top,
  delay,
  length,
}: {
  top: number;
  delay: number;
  length: number;
}) {
  return (
    <div
      className="absolute h-px bg-gradient-to-r from-transparent via-[#2563eb]/[0.04] to-transparent dark:via-[#2563eb]/[0.06]"
      style={{
        top: `${top}%`,
        left: `${(100 - length) / 2}%`,
        width: "0%",
        animation: `growLine 1s ${delay}s cubic-bezier(0.25, 0.1, 0.25, 1) forwards`,
      }}
      data-length={length}
    />
  );
}

interface BarConfig {
  height: number;
  delay: number;
  left: number;
  width: number;
}

interface DotConfig {
  top: number;
  left: number;
  delay: number;
  size: number;
}

interface LineConfig {
  top: number;
  delay: number;
  length: number;
}

export function DataVizBackground() {
  const stylesRef = useRef<HTMLStyleElement | null>(null);

  useEffect(() => {
    if (stylesRef.current) return;

    const style = document.createElement("style");
    style.textContent = `
      @keyframes growBar {
        to { height: var(--target-height); }
      }
      @keyframes fadeInDot {
        to { opacity: 1; }
      }
      @keyframes growLine {
        to { width: var(--target-length); }
      }
    `;
    document.head.appendChild(style);
    stylesRef.current = style;

    return () => {
      if (stylesRef.current) {
        document.head.removeChild(stylesRef.current);
      }
    };
  }, []);

  const bars: BarConfig[] = Array.from({ length: 20 }, () => ({
    height: 20 + Math.random() * 60,
    delay: Math.random() * 1.5,
    left: 5 + Math.random() * 90,
    width: 1 + Math.random() * 3,
  }));

  const dots: DotConfig[] = Array.from({ length: 35 }, () => ({
    top: 10 + Math.random() * 80,
    left: 5 + Math.random() * 90,
    delay: Math.random() * 2,
    size: 1 + Math.random() * 3,
  }));

  const lines: LineConfig[] = Array.from({ length: 5 }, () => ({
    top: 15 + Math.random() * 70,
    delay: Math.random() * 1,
    length: 30 + Math.random() * 50,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="relative w-full h-full">
        {lines.map((l, i) => (
          <div
            key={`line-${i}`}
            style={{
              position: "absolute",
              top: `${l.top}%`,
              left: `${(100 - l.length) / 2}%`,
              height: "1px",
              background: "linear-gradient(90deg, transparent, rgba(37, 99, 235, 0.04), transparent)",
              width: "0%",
              animation: `growLine 1s ${l.delay}s cubic-bezier(0.25, 0.1, 0.25, 1) forwards`,
            }}
            className="dark:from-transparent dark:via-blue-500/5 dark:to-transparent"
          />
        ))}
        {bars.map((b, i) => (
          <div
            key={`bar-${i}`}
            style={{
              position: "absolute",
              bottom: 0,
              left: `${b.left}%`,
              width: `${b.width}px`,
              borderRadius: "9999px",
              opacity: 0.06,
              background: "#2563eb",
              height: "0%",
              animation: `growBar 1.2s ${b.delay}s cubic-bezier(0.25, 0.1, 0.25, 1) forwards`,
              ["--target-height" as string]: `${b.height}%`,
            } as React.CSSProperties}
          />
        ))}
        {dots.map((d, i) => (
          <div
            key={`dot-${i}`}
            style={{
              position: "absolute",
              top: `${d.top}%`,
              left: `${d.left}%`,
              width: d.size,
              height: d.size,
              borderRadius: "50%",
              background: "#2563eb",
              opacity: 0,
              animation: `fadeInDot 0.8s ${d.delay}s ease-out forwards`,
            }}
            className="bg-[#2563eb]/[0.05] dark:bg-[#2563eb]/[0.08]"
          />
        ))}
      </div>
    </div>
  );
}
