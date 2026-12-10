"use client";

import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";

export type DonutSlice = { label: string; value: number; color: string };

export type DonutChartProps = {
  data: DonutSlice[];
  /** Diameter, in px. */
  size?: number;
  /** Ring thickness, in px. */
  thickness?: number;
  /** Shown in the middle when nothing is hovered. */
  centerLabel?: string;
  format?: (n: number) => string;
  className?: string;
};

/**
 * A donut chart whose slices sweep in one after another. Hover a slice or
 * its legend row: it pops out, the others dim, and the middle shows its share.
 */
export function DonutChart({
  data,
  size = 180,
  thickness = 26,
  centerLabel = "Total",
  format = (n) => n.toLocaleString(),
  className,
}: DonutChartProps) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const [active, setActive] = useState<number | null>(null);
  const total = data.reduce((a, d) => a + d.value, 0);
  const c = size / 2;
  const r = c - thickness / 2 - 6;
  const gapFrac = 0.006;

  let start = 0;
  const slices = data.map((d) => {
    const frac = d.value / total;
    const s = { ...d, frac, start };
    start += frac;
    return s;
  });
  const shown = active === null ? null : slices[active];

  return (
    <div
      ref={ref}
      className={`inline-flex flex-wrap items-center gap-6 ${className ?? ""}`}
    >
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          role="img"
          aria-label={slices
            .map((s) => `${s.label} ${Math.round(s.frac * 100)}%`)
            .join(", ")}
          className="-rotate-90"
        >
          {slices.map((s, i) => {
            const mid = (s.start + s.frac / 2) * Math.PI * 2;
            const pop = active === i ? 6 : 0;
            return (
              <motion.circle
                key={s.label}
                cx={c}
                cy={c}
                r={r}
                fill="none"
                stroke={s.color}
                strokeWidth={active === i ? thickness + 6 : thickness}
                strokeDasharray={`0 1`}
                pathLength={1}
                initial={{ strokeDasharray: `0 1`, strokeDashoffset: -s.start }}
                animate={{
                  strokeDasharray: seen
                    ? `${Math.max(0, s.frac - gapFrac)} ${1 - s.frac + gapFrac}`
                    : "0 1",
                  strokeDashoffset: -s.start,
                  x: Math.cos(mid) * pop,
                  y: Math.sin(mid) * pop,
                  opacity: active === null || active === i ? 1 : 0.35,
                }}
                transition={{
                  strokeDasharray: {
                    duration: 0.6,
                    delay: 0.15 + s.start * 0.9,
                    ease: "easeOut",
                  },
                  default: { type: "spring", stiffness: 400, damping: 26 },
                }}
                onPointerEnter={() => setActive(i)}
                onPointerLeave={() => setActive(null)}
                style={{ cursor: "pointer", transition: "stroke-width .2s" }}
              />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span
            className="font-medium opacity-60"
            style={{ fontSize: size < 140 ? 10 : 12 }}
          >
            {shown ? shown.label : centerLabel}
          </span>
          <span
            className="leading-tight font-bold tracking-[-0.03em] tabular-nums"
            style={{ fontSize: Math.max(15, Math.min(26, size * 0.145)) }}
          >
            {shown ? `${Math.round(shown.frac * 100)}%` : format(total)}
          </span>
          {shown && (
            <span className="font-mono text-[11px] opacity-50">
              {format(shown.value)}
            </span>
          )}
        </div>
      </div>
      <ul className="space-y-1">
        {slices.map((s, i) => (
          <li key={s.label}>
            <button
              type="button"
              onPointerEnter={() => setActive(i)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className={`flex w-full items-center gap-2.5 rounded-lg px-2 py-1 text-left text-sm transition-opacity ${active === null || active === i ? "" : "opacity-40"}`}
            >
              <span
                className="size-2.5 rounded-full"
                style={{ background: s.color }}
              />
              <span className="flex-1">{s.label}</span>
              <span className="font-mono text-xs opacity-60">
                {Math.round(s.frac * 100)}%
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
