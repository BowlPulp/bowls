"use client";

import { motion } from "motion/react";

export type StretchDotsProps = {
  /** Number of pages. */
  count: number;
  /** Current page, from 0. */
  index: number;
  onChange: (index: number) => void;
  /** Show previous / next arrows either side. */
  arrows?: boolean;
  className?: string;
};

/**
 * Pagination dots for carousels and onboarding. The current dot stretches
 * into a pill, and moving between pages squeezes it across like toothpaste.
 */
export function StretchDots({ count, index, onChange, arrows = true, className }: StretchDotsProps) {
  const go = (i: number) => onChange(Math.max(0, Math.min(count - 1, i)));
  const arrow = "flex size-9 items-center justify-center rounded-full border border-current/20 text-sm transition-opacity disabled:opacity-25";

  return (
    <div className={`inline-flex items-center gap-4 ${className ?? ""}`}>
      {arrows && (
        <button type="button" aria-label="Previous" onClick={() => go(index - 1)} disabled={index === 0} className={arrow}>
          ←
        </button>
      )}
      <div role="tablist" aria-label="Pages" className="flex items-center gap-2">
        {Array.from({ length: count }, (_, i) => {
          const on = i === index;
          return (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={on}
              aria-label={`Page ${i + 1} of ${count}`}
              onClick={() => go(i)}
              className="flex h-4 items-center"
            >
              <motion.span
                className="block h-2 rounded-full bg-current"
                initial={false}
                animate={{ width: on ? 28 : 8, opacity: on ? 1 : 0.28 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
          );
        })}
      </div>
      {arrows && (
        <button type="button" aria-label="Next" onClick={() => go(index + 1)} disabled={index === count - 1} className={arrow}>
          →
        </button>
      )}
    </div>
  );
}
