"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";

export type Ring = { label: string; value: number; goal: number; color: string; unit?: string };

export type ActivityRingsProps = {
  rings: Ring[];
  /** Diameter, in px. */
  size?: number;
  /** Ring thickness, in px. */
  thickness?: number;
  /** Show a legend beside the rings. */
  legend?: boolean;
  className?: string;
};

/**
 * Concentric progress rings, fitness-app style. They wind up when they
 * scroll into view, and anything over its goal laps round with a darker tip.
 */
export function ActivityRings({ rings, size = 160, thickness = 16, legend = true, className }: ActivityRingsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const gap = 3;
  const c = size / 2;

  return (
    <div ref={ref} className={`inline-flex items-center gap-6 ${className ?? ""}`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={rings.map((r) => `${r.label} ${r.value} of ${r.goal}${r.unit ? " " + r.unit : ""}`).join(", ")}>
        {rings.map((r, i) => {
          const radius = c - thickness / 2 - i * (thickness + gap);
          const frac = r.value / r.goal;
          return (
            <g key={r.label} transform={`rotate(-90 ${c} ${c})`}>
              <circle cx={c} cy={c} r={radius} fill="none" stroke={r.color} strokeOpacity={0.18} strokeWidth={thickness} />
              <motion.circle
                cx={c}
                cy={c}
                r={radius}
                fill="none"
                stroke={r.color}
                strokeWidth={thickness}
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: seen ? Math.min(frac, 1) : 0 }}
                transition={{ duration: 1.4, ease: [0.3, 0.8, 0.3, 1], delay: i * 0.15 }}
              />
              {frac > 1 && (
                // the overlap lap, with a shadowed tip so you can see it went round again
                <motion.circle
                  cx={c}
                  cy={c}
                  r={radius}
                  fill="none"
                  stroke={r.color}
                  strokeWidth={thickness}
                  strokeLinecap="round"
                  style={{ filter: "drop-shadow(0 0 3px rgba(0,0,0,.45))" }}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: seen ? Math.min(frac - 1, 0.98) : 0 }}
                  transition={{ duration: 0.9, ease: [0.3, 0.8, 0.3, 1], delay: 1.3 + i * 0.15 }}
                />
              )}
            </g>
          );
        })}
      </svg>
      {legend && (
        <ul className="space-y-2">
          {rings.map((r) => (
            <li key={r.label}>
              <span className="block text-xs font-semibold tracking-wide uppercase" style={{ color: r.color }}>
                {r.label}
              </span>
              <span className="text-[20px] font-bold tracking-[-0.02em] tabular-nums">
                {r.value}
                <span className="text-sm font-medium opacity-50">
                  /{r.goal}
                  {r.unit && ` ${r.unit}`}
                </span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
