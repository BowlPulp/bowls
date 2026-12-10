"use client";

import { AnimatePresence, motion, useAnimate } from "motion/react";
import { useEffect, useRef, useState } from "react";

export type NumberStepperProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  className?: string;
};

/**
 * A − / + quantity picker. The number rolls up or down as it changes,
 * holding a button repeats and speeds up, and hitting a limit gives a
 * little shake instead of silently doing nothing.
 */
export function NumberStepper({
  value,
  onChange,
  min = 0,
  max = 99,
  step = 1,
  label = "Quantity",
  className,
}: NumberStepperProps) {
  const [dir, setDir] = useState(1);
  const [scope, animate] = useAnimate();
  const latest = useRef(value);
  latest.current = value;
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const change = (d: number) => {
    const next = latest.current + d;
    if (next < min || next > max) {
      animate(scope.current, { x: [0, -6, 6, -3, 3, 0] }, { duration: 0.35 });
      return false;
    }
    setDir(d > 0 ? 1 : -1);
    onChange(next);
    latest.current = next;
    return true;
  };
  const hold = (d: number, delay = 380) => {
    if (!change(d)) return;
    timer.current = setTimeout(() => hold(d, Math.max(50, delay * 0.8)), delay);
  };
  const stop = () => clearTimeout(timer.current);
  useEffect(() => stop, []);

  const btn =
    "flex size-8 items-center justify-center rounded-[8px] text-[17px] leading-none transition-colors hover:bg-white active:bg-white/70 disabled:opacity-30 disabled:hover:bg-transparent select-none dark:hover:bg-white/[.12]";
  return (
    <div
      ref={scope}
      role="group"
      aria-label={label}
      className={`inline-flex items-center gap-0.5 rounded-[11px] bg-black/[.05] p-[3px] dark:bg-white/[.08] ${className ?? ""}`}
    >
      <button
        type="button"
        aria-label="Decrease"
        disabled={value <= min}
        onPointerDown={() => hold(-step)}
        onPointerUp={stop}
        onPointerLeave={stop}
        onKeyDown={(e) =>
          (e.key === "Enter" || e.key === " ") &&
          (e.preventDefault(), change(-step))
        }
        className={btn}
      >
        −
      </button>
      <span
        className="relative flex h-8 w-10 items-center justify-center overflow-hidden text-[15px] font-medium tabular-nums"
        aria-live="polite"
      >
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.span
            key={value}
            custom={dir}
            variants={{
              in: (d: number) => ({ y: d * 22, opacity: 0 }),
              shown: { y: 0, opacity: 1 },
              out: (d: number) => ({ y: d * -22, opacity: 0 }),
            }}
            initial="in"
            animate="shown"
            exit="out"
            transition={{ type: "spring", stiffness: 500, damping: 32 }}
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </span>
      <button
        type="button"
        aria-label="Increase"
        disabled={value >= max}
        onPointerDown={() => hold(step)}
        onPointerUp={stop}
        onPointerLeave={stop}
        onKeyDown={(e) =>
          (e.key === "Enter" || e.key === " ") &&
          (e.preventDefault(), change(step))
        }
        className={btn}
      >
        +
      </button>
    </div>
  );
}
