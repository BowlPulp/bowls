"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export type ScribbleKind = "underline" | "circle" | "box" | "strike" | "double";

export type ScribbleProps = {
  children: ReactNode;
  kind?: ScribbleKind;
  /** Pen colour. */
  color?: string;
  /** Line width, in px. */
  strokeWidth?: number;
  /** Seconds to draw. */
  duration?: number;
  /** Seconds before drawing starts. */
  delay?: number;
  className?: string;
};

// Hand-drawn shapes in a 100 × 40 box around the text; slightly wobbly on purpose.
const PATHS: Record<ScribbleKind, string[]> = {
  underline: ["M2 34 C 22 31, 48 36, 70 33 S 92 31, 98 34"],
  double: ["M2 32 C 25 30, 55 34, 98 31", "M6 38 C 30 36, 60 39, 94 36"],
  strike: ["M1 21 C 20 18, 50 23, 75 19 S 95 20, 99 18"],
  circle: ["M52 3 C 22 1, 1 9, 2 21 C 3 34, 30 39, 56 38 C 84 37, 99 30, 98 19 C 97 8, 76 2, 44 4 C 36 5, 30 7, 27 9"],
  box: ["M3 4 C 30 2, 70 5, 97 3 C 98 15, 96 28, 98 37 C 70 38, 30 36, 2 38 C 3 27, 1 15, 4 2"],
};

/** Scales a path drawn in the 100 × 40 box to the real size in px, so the line is drawn in true pixels. */
const fit = (d: string, w: number, h: number) =>
  d.replace(/(-?\d*\.?\d+) (-?\d*\.?\d+)/g, (_, x: string, y: string) => `${((+x / 100) * w).toFixed(1)} ${((+y / 40) * h).toFixed(1)}`);

/** A word circled, underlined or crossed out by hand, drawn as it scrolls into view. */
export function Scribble({ children, kind = "underline", color = "currentColor", strokeWidth = 3, duration = 0.8, delay = 0.2, className }: ScribbleProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      setSize((s) => (Math.abs(s.w - r.width) < 0.5 && Math.abs(s.h - r.height) < 0.5 ? s : { w: r.width, h: r.height }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const around = kind === "circle" || kind === "box";
  const box = around
    ? { left: "-0.35em", top: "-0.28em", width: "calc(100% + 0.7em)", height: "calc(100% + 0.56em)" }
    : { left: "-0.1em", top: 0, width: "calc(100% + 0.2em)", height: kind === "strike" ? "100%" : "calc(100% + 0.18em)" };

  return (
    <span ref={ref} className={`relative inline-block whitespace-nowrap ${className ?? ""}`}>
      <span className="relative z-10">{children}</span>
      <svg ref={svg} aria-hidden viewBox={`0 0 ${size.w || 100} ${size.h || 40}`} className="pointer-events-none absolute z-0 overflow-visible" style={box}>
        {size.w > 0 && PATHS[kind].map((d, i) => (
          <motion.path
            key={i}
            d={fit(d, size.w, size.h)}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: reduce ? 1 : 0, opacity: reduce ? 1 : 0 }}
            animate={inView ? { pathLength: 1, opacity: 1 } : undefined}
            transition={{ pathLength: { duration, delay: delay + i * duration * 0.6, ease: [0.65, 0, 0.35, 1] }, opacity: { duration: 0.01, delay: delay + i * duration * 0.6 } }}
          />
        ))}
      </svg>
    </span>
  );
}
