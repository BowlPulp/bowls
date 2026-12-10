"use client";

import { motion } from "motion/react";

export type StepperProps = {
  steps: string[];
  /** Current step, from 0. Steps before it show as done. */
  current: number;
  /** Let people jump back to finished steps by clicking them. */
  onStepClick?: (index: number) => void;
  /** Colour of finished steps and the line. */
  color?: string;
  className?: string;
};

/**
 * Progress through a multi-step flow, like checkout or onboarding. The line
 * fills in as you advance, finished steps get a drawn tick, and the current
 * one pulses gently.
 */
export function Stepper({
  steps,
  current,
  onStepClick,
  color = "#0071e3",
  className,
}: StepperProps) {
  const pct =
    steps.length > 1
      ? (Math.min(current, steps.length - 1) / (steps.length - 1)) * 100
      : 0;

  return (
    <div className={className}>
      <ol
        className="relative flex justify-between"
        aria-label={`Step ${current + 1} of ${steps.length}`}
      >
        <span
          aria-hidden="true"
          className="absolute top-4 right-4 left-4 h-[3px] -translate-y-1/2 rounded-full"
        >
          <motion.span
            className="block h-full rounded-full"
            style={{ background: color }}
            animate={{ width: `${pct}%` }}
            transition={{ type: "spring", stiffness: 160, damping: 24 }}
          />
        </span>
        {steps.map((s, i) => {
          const done = i < current;
          const now = i === current;
          return (
            <li
              key={s}
              className="relative flex flex-col items-center gap-2"
              aria-current={now ? "step" : undefined}
            >
              <button
                type="button"
                disabled={!done || !onStepClick}
                onClick={() => onStepClick?.(i)}
                aria-label={`${s}${done ? ", done" : now ? ", current" : ""}`}
                className="relative flex size-8 items-center justify-center rounded-full"
              >
                {now && (
                  <motion.span
                    className="absolute inset-0 rounded-full"
                    style={{ background: color }}
                    animate={{ scale: [1, 1.5], opacity: [0.25, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 1.6,
                      ease: "easeOut",
                    }}
                  />
                )}
                <motion.span
                  className="relative flex size-8 items-center justify-center rounded-full border-2 font-mono text-xs font-semibold"
                  animate={{
                    backgroundColor: done
                      ? color
                      : now
                        ? "#ffffff"
                        : "rgba(255,255,255,0)",
                    borderColor: done || now ? color : "rgba(128,128,128,.35)",
                    scale: now ? 1.08 : 1,
                  }}
                  transition={{ duration: 0.25 }}
                >
                  {done ? (
                    <svg
                      viewBox="0 0 16 16"
                      className="size-4"
                      aria-hidden="true"
                    >
                      <motion.path
                        d="M3.5 8.5l3 3 6-6.5"
                        fill="none"
                        stroke="#fff"
                        strokeWidth={2.2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.3, delay: 0.15 }}
                      />
                    </svg>
                  ) : (
                    <span
                      style={{ color: now ? color : undefined }}
                      className={now ? "" : "opacity-50"}
                    >
                      {i + 1}
                    </span>
                  )}
                </motion.span>
              </button>
              <span
                className={`text-xs font-medium whitespace-nowrap transition-opacity ${done || now ? "opacity-100" : "opacity-45"}`}
              >
                {s}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
