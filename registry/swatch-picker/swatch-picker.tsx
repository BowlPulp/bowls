"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useRef, useState } from "react";

export type Swatch = { name: string; value: string };

export type SwatchPickerProps = {
  colors: Swatch[];
  /** Controlled value (a colour's `value`). */
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Shown above the swatches and read out to screen readers. */
  label?: string;
  /** Diameter of each colour dot, in px. */
  size?: number;
  className?: string;
};

/** Dark tick on light colours, white tick on dark ones. */
function tickColor(hex: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return "#fff";
  const n = parseInt(m[1], 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b > 170 ? "#1d1d1f" : "#fff";
}

/**
 * A row of colour dots in a soft tray. A lens glides to the one you pick, the
 * dot draws a tick, and the colour's name slides in underneath.
 * It is a radio group: arrow keys move between colours.
 */
export function SwatchPicker({
  colors,
  value,
  defaultValue,
  onChange,
  label = "Accent colour",
  size = 22,
  className,
}: SwatchPickerProps) {
  const uid = useId();
  const [inner, setInner] = useState(defaultValue ?? colors[0]?.value);
  const current = value ?? inner;
  const index = Math.max(
    0,
    colors.findIndex((c) => c.value === current),
  );
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const cell = size + 14;

  const pick = (i: number) => {
    const c = colors[(i + colors.length) % colors.length];
    if (value === undefined) setInner(c.value);
    onChange?.(c.value);
    return (i + colors.length) % colors.length;
  };

  return (
    <div className={className}>
      <div className="mb-2.5 flex items-baseline justify-between gap-4 text-[13px]">
        <span id={`${uid}-label`} className="font-medium">
          {label}
        </span>
        <span className="relative h-[18px] min-w-[90px] overflow-hidden text-right text-[#86868b]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={colors[index]?.value}
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 38 }}
              className="block"
            >
              {colors[index]?.name}
            </motion.span>
          </AnimatePresence>
        </span>
      </div>

      <div
        role="radiogroup"
        aria-labelledby={`${uid}-label`}
        className="inline-flex rounded-full bg-black/[.04] p-1 ring-1 ring-black/[.06] dark:bg-white/[.06] dark:ring-white/[.08]"
        onKeyDown={(e) => {
          const step = {
            ArrowRight: 1,
            ArrowDown: 1,
            ArrowLeft: -1,
            ArrowUp: -1,
          }[e.key];
          if (!step) return;
          e.preventDefault();
          refs.current[pick(index + step)]?.focus();
        }}
      >
        {colors.map((c, i) => {
          const on = i === index;
          return (
            <button
              key={c.value}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={on}
              aria-label={c.name}
              tabIndex={on ? 0 : -1}
              onClick={() => pick(i)}
              className="group relative flex items-center justify-center rounded-full outline-none"
              style={{ width: cell, height: cell }}
            >
              {on && (
                <motion.span
                  layoutId={`${uid}-lens`}
                  className="absolute inset-0 rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,.08),0_4px_10px_-2px_rgba(0,0,0,.14)] ring-1 ring-black/[.04] group-focus-visible:ring-2 group-focus-visible:ring-[#86868b] dark:bg-[#3a3a3c]"
                  transition={{ type: "spring", stiffness: 500, damping: 38 }}
                />
              )}
              <motion.span
                className="relative flex items-center justify-center rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,.08)]"
                style={{ width: size, height: size, background: c.value }}
                animate={{ scale: on ? 1 : 0.82 }}
                whileHover={{ scale: on ? 1 : 0.92 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              >
                <AnimatePresence>
                  {on && (
                    <motion.svg
                      viewBox="0 0 24 24"
                      className="size-[60%]"
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.6 }}
                      aria-hidden
                    >
                      <motion.path
                        d="M5 12.5 10 17l9-10"
                        fill="none"
                        stroke={tickColor(c.value)}
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.25, delay: 0.08 }}
                      />
                    </motion.svg>
                  )}
                </AnimatePresence>
              </motion.span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
