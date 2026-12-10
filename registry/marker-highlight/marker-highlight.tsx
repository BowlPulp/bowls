"use client";

import { useInView } from "motion/react";
import { useRef, type ReactNode } from "react";

export type MarkerHighlightProps = {
  children: ReactNode;
  /** Highlighter ink. */
  color?: string;
  /** Seconds to swipe across. */
  duration?: number;
  /** Seconds to wait once it scrolls into view. */
  delay?: number;
  /** Swipe every time it comes into view, not just the first. */
  repeat?: boolean;
  className?: string;
};

/**
 * Words that get swiped with a highlighter pen as they scroll into view,
 * slightly tilted and uneven like a real marker. Wraps across lines.
 */
export function MarkerHighlight({
  children,
  color = "#ffe066",
  duration = 0.8,
  delay = 0.15,
  repeat = false,
  className,
}: MarkerHighlightProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: !repeat, amount: 0.8 });

  return (
    <span
      ref={ref}
      className={className}
      style={{
        backgroundImage: `linear-gradient(100deg, transparent 0.4em, ${color} 0.5em, ${color} calc(100% - 0.4em), transparent calc(100% - 0.3em))`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "0 85%",
        backgroundSize: seen ? "100% 0.62em" : "0% 0.62em",
        transition: `background-size ${duration}s cubic-bezier(.65,0,.35,1) ${seen ? delay : 0}s`,
        boxDecorationBreak: "clone",
        WebkitBoxDecorationBreak: "clone",
        padding: "0 0.12em",
        margin: "0 -0.12em",
        borderRadius: "0.2em",
      }}
    >
      {children}
    </span>
  );
}
