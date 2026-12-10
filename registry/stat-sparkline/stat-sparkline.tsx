"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from "motion/react";
import { useEffect, useId, useRef, useState } from "react";

export type StatSparklineProps = {
  label: string;
  /** The series, oldest first. The last value is the headline. */
  data: number[];
  /** Formats the headline and hover values. */
  format?: (n: number) => string;
  /** Line colour. Rises use it; falls switch to `downColor`. */
  color?: string;
  downColor?: string;
  className?: string;
};

/**
 * A KPI card: the number counts up, the change since the start shows as a
 * badge, and a sparkline draws itself underneath. Hover the line to scrub through values.
 */
export function StatSparkline({
  label,
  data,
  format = (n) => Math.round(n).toLocaleString(),
  color = "#0071e3",
  downColor = "#dc2626",
  className,
}: StatSparklineProps) {
  const id = useId().replace(/:/g, "");
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const [hover, setHover] = useState<number | null>(null);
  const last = data[data.length - 1];
  const first = data[0];
  const change = first ? ((last - first) / Math.abs(first)) * 100 : 0;
  const up = change >= 0;
  const tint = up ? color : downColor;

  const count = useMotionValue(0);
  const shown = useTransform(count, (v) => format(v));
  useEffect(() => {
    if (!seen) return;
    const c = animate(count, last, { duration: 1.2, ease: [0.2, 0.8, 0.3, 1] });
    return () => c.stop();
  }, [seen, last, count]);

  const W = 240;
  const H = 64;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const pts = data.map(
    (v, i) =>
      [
        (i / (data.length - 1)) * W,
        H - 6 - ((v - min) / (max - min || 1)) * (H - 12),
      ] as const,
  );
  const line = pts
    .map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(" ");
  const area = `${line} L${W} ${H} L0 ${H} Z`;

  return (
    <div
      ref={ref}
      className={`rounded-[22px] border border-current/10 p-5 ${className ?? ""}`}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium opacity-60">{label}</p>
        <span
          className="rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold"
          style={{
            color: tint,
            background: `color-mix(in srgb, ${tint} 14%, transparent)`,
          }}
        >
          {up ? "▲" : "▼"} {Math.abs(change).toFixed(1)}%
        </span>
      </div>
      <p className="mt-1 text-[38px] leading-none font-bold tracking-[-0.04em] tabular-nums">
        {hover !== null ? (
          format(data[hover])
        ) : (
          <motion.span>{shown}</motion.span>
        )}
      </p>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-4 w-full overflow-visible"
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setHover(
            Math.max(
              0,
              Math.min(
                data.length - 1,
                Math.round(
                  ((e.clientX - r.left) / r.width) * (data.length - 1),
                ),
              ),
            ),
          );
        }}
        onPointerLeave={() => setHover(null)}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={tint} stopOpacity={0.28} />
            <stop offset="1" stopColor={tint} stopOpacity={0} />
          </linearGradient>
        </defs>
        <motion.path
          d={area}
          fill={`url(#${id})`}
          initial={{ opacity: 0 }}
          animate={{ opacity: seen ? 1 : 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        />
        <motion.path
          d={line}
          fill="none"
          stroke={tint}
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: seen ? 1 : 0 }}
          transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
        />
        {hover !== null && (
          <>
            <line
              x1={pts[hover][0]}
              x2={pts[hover][0]}
              y1={0}
              y2={H}
              stroke="currentColor"
              strokeOpacity={0.2}
              strokeDasharray="3 3"
            />
            <circle
              cx={pts[hover][0]}
              cy={pts[hover][1]}
              r={4.5}
              fill={tint}
              stroke="white"
              strokeWidth={2}
            />
          </>
        )}
      </svg>
    </div>
  );
}
