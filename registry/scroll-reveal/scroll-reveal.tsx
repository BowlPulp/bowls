"use client";

import { motion, useReducedMotion } from "motion/react";
import { Children, type ReactNode, type RefObject } from "react";

export type ScrollRevealProps = {
  children: ReactNode;
  /** How each child arrives. */
  effect?: "rise" | "blur" | "scale" | "slide";
  /** Seconds between one child and the next. */
  stagger?: number;
  /** Play again every time it scrolls back into view. */
  repeat?: boolean;
  /** The scrolling element, if it isn't the page. */
  root?: RefObject<Element | null>;
  className?: string;
};

const EFFECTS = {
  rise: { hidden: { opacity: 0, y: 28 }, shown: { opacity: 1, y: 0 } },
  blur: { hidden: { opacity: 0, filter: "blur(10px)", y: 8 }, shown: { opacity: 1, filter: "blur(0px)", y: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.85 }, shown: { opacity: 1, scale: 1 } },
  slide: { hidden: { opacity: 0, x: -36 }, shown: { opacity: 1, x: 0 } },
};

/**
 * Wrap a list, a grid or a paragraph's worth of blocks: each child eases in
 * one after another as the group scrolls into view.
 */
export function ScrollReveal({ children, effect = "rise", stagger = 0.08, repeat = false, root, className }: ScrollRevealProps) {
  const reduce = useReducedMotion();
  const fx = EFFECTS[effect];
  return (
    <motion.div
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="shown"
      viewport={{ once: !repeat, amount: 0.25, root }}
      transition={{ staggerChildren: stagger }}
    >
      {Children.map(children, (child) => (
        <motion.div variants={fx} transition={{ type: "spring", stiffness: 140, damping: 20 }}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}
