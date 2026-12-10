"use client";

import { motion } from "motion/react";
import { useId, useState } from "react";

export type StarRatingProps = {
  value: number;
  onChange: (value: number) => void;
  /** Number of stars. */
  max?: number;
  /** Size of each star, in px. */
  size?: number;
  /** Filled colour. */
  color?: string;
  /** Words for each score, read out and shown under the stars. */
  labels?: string[];
  label?: string;
  className?: string;
};

/**
 * Stars that light up as you hover, then pop and throw a few sparks when you
 * pick one. Works as a radio group with the arrow keys.
 */
export function StarRating({
  value,
  onChange,
  max = 5,
  size = 34,
  color = "currentColor",
  labels = ["Not for me", "It’s okay", "Pretty good", "Really good", "Love it"],
  label = "Rating",
  className,
}: StarRatingProps) {
  const name = useId();
  const [hover, setHover] = useState(0);
  const [burst, setBurst] = useState(0);
  const shown = hover || value;

  return (
    <div className={className}>
      <div
        role="radiogroup"
        aria-label={label}
        className="flex gap-1"
        onMouseLeave={() => setHover(0)}
      >
        {Array.from({ length: max }, (_, i) => {
          const n = i + 1;
          const on = n <= shown;
          return (
            <label
              key={n}
              className="relative cursor-pointer"
              onMouseEnter={() => setHover(n)}
            >
              <input
                type="radio"
                name={name}
                value={n}
                checked={value === n}
                onChange={() => {
                  onChange(n);
                  setBurst((b) => b + 1);
                }}
                aria-label={`${n} star${n > 1 ? "s" : ""}${labels[i] ? `, ${labels[i]}` : ""}`}
                className="peer sr-only"
              />
              <motion.svg
                viewBox="0 0 24 24"
                width={size}
                height={size}
                aria-hidden="true"
                className="rounded-md peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-current"
                animate={
                  value === n && burst
                    ? { scale: [1, 1.35, 0.95, 1], rotate: [0, -12, 6, 0] }
                    : { scale: on ? 1.06 : 1 }
                }
                transition={{ duration: 0.45 }}
                key={value === n ? `b${burst}` : "s"}
              >
                <path
                  d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2 6.3 20.3l1.2-6.4L2.8 9.5l6.4-.8z"
                  fill={on ? color : "transparent"}
                  stroke={on ? color : "currentColor"}
                  strokeOpacity={on ? 1 : 0.3}
                  strokeWidth={1.6}
                  strokeLinejoin="round"
                  style={{ transition: `fill .15s ${i * 0.03}s, stroke .15s` }}
                />
              </motion.svg>
              {value === n && burst > 0 && (
                <span
                  key={burst}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                >
                  {Array.from({ length: 6 }, (_, k) => {
                    const a = (k / 6) * Math.PI * 2;
                    return (
                      <motion.span
                        key={k}
                        className="absolute top-1/2 left-1/2 size-1.5 rounded-full"
                        style={{ background: color }}
                        initial={{ x: "-50%", y: "-50%", opacity: 1, scale: 1 }}
                        animate={{
                          x: `calc(-50% + ${Math.cos(a) * size * 0.8}px)`,
                          y: `calc(-50% + ${Math.sin(a) * size * 0.8}px)`,
                          opacity: 0,
                          scale: 0.3,
                        }}
                        transition={{ duration: 0.55, ease: "easeOut" }}
                      />
                    );
                  })}
                </span>
              )}
            </label>
          );
        })}
      </div>
      <p
        aria-live="polite"
        className="mt-2 h-5 text-center text-sm font-medium opacity-70"
      >
        {shown ? labels[shown - 1] : ""}
      </p>
    </div>
  );
}
