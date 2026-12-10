"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from "motion/react";
import { useState, type RefObject } from "react";

export type ScrollProgressProps = {
  /** The scrolling element, if it isn't the page. */
  container?: RefObject<HTMLElement | null>;
  /** A thin bar along the top, or a ring with the percentage inside. */
  variant?: "bar" | "ring";
  /** Bar or ring colour. */
  color?: string;
  /** Ring: show a back-to-top arrow once you reach the end. */
  backToTop?: boolean;
  /** For the ring, position it with a wrapper (e.g. a fixed corner div): the ring itself is `relative`. */
  className?: string;
};

/**
 * Shows how far through a page or panel you are, as a springy bar across
 * the top or a ring that counts up and turns into a back-to-top button at the end.
 */
export function ScrollProgress({
  container,
  variant = "bar",
  color = "#0071e3",
  backToTop = true,
  className,
}: ScrollProgressProps) {
  const { scrollYProgress } = useScroll({ container });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });
  const [pct, setPct] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) =>
    setPct(Math.round(v * 100)),
  );
  const dash = useTransform(smooth, (v) => v);

  if (variant === "bar")
    return (
      <motion.div
        role="progressbar"
        aria-label="Reading progress"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        className={`h-1 origin-left ${className ?? ""}`}
        style={{ scaleX: smooth, background: color }}
      />
    );

  const done = pct >= 99;
  const toTop = () =>
    (container?.current ?? window).scrollTo({ top: 0, behavior: "smooth" });
  return (
    <button
      type="button"
      onClick={done && backToTop ? toTop : undefined}
      aria-label={done && backToTop ? "Back to top" : `${pct}% read`}
      className={`relative grid size-14 place-items-center rounded-full ${className ?? ""}`}
    >
      <svg
        viewBox="0 0 56 56"
        className="absolute inset-0 -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="28"
          cy="28"
          r="24"
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.12}
          strokeWidth={4}
        />
        <motion.circle
          cx="28"
          cy="28"
          r="24"
          fill="none"
          stroke={color}
          strokeWidth={4}
          strokeLinecap="round"
          style={{ pathLength: dash }}
        />
      </svg>
      <motion.span
        key={done ? "top" : "pct"}
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="font-mono text-xs font-semibold tabular-nums"
      >
        {done && backToTop ? "↑" : `${pct}%`}
      </motion.span>
    </button>
  );
}
