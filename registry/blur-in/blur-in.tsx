"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

export type BlurInProps = {
  /** The text to reveal. */
  text: string;
  /** Reveal word by word or letter by letter. */
  by?: "word" | "letter";
  /** Seconds between pieces. */
  stagger?: number;
  /** Seconds before it starts. */
  delay?: number;
  /** Play again each time it scrolls into view. */
  repeat?: boolean;
  className?: string;
};

/** Text that comes into focus piece by piece as it scrolls into view. */
export function BlurIn({ text, by = "word", stagger, delay = 0, repeat = false, className }: BlurInProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: !repeat, amount: 0.4 });
  const reduce = useReducedMotion();
  const pieces = by === "word" ? text.split(/(\s+)/) : Array.from(text);
  const step = stagger ?? (by === "word" ? 0.08 : 0.025);
  let n = 0;

  return (
    <span ref={ref} aria-label={text} className={className}>
      {pieces.map((p, i) =>
        /^\s+$/.test(p) ? (
          <span key={i}>{p}</span>
        ) : (
          <motion.span
            key={i}
            aria-hidden
            className="inline-block whitespace-pre"
            initial={reduce ? false : { opacity: 0, filter: "blur(10px)", y: "0.25em" }}
            animate={inView || reduce ? { opacity: 1, filter: "blur(0px)", y: "0em" } : { opacity: 0, filter: "blur(10px)", y: "0.25em" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: delay + n++ * step }}
          >
            {p}
          </motion.span>
        ),
      )}
    </span>
  );
}
