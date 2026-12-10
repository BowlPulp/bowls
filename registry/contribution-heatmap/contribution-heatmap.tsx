"use client";

import { motion, useInView } from "motion/react";
import { useMemo, useRef, useState } from "react";

export type HeatmapDay = { date: string; count: number };

export type ContributionHeatmapProps = {
  /** One entry per day, oldest first, ISO dates. */
  days: HeatmapDay[];
  /** Colour of the busiest days; quieter days fade towards transparent. */
  color?: string;
  /** Cell size, in px. */
  cell?: number;
  /** Word for what's being counted. */
  unit?: string;
  className?: string;
};

/**
 * A GitHub-style activity calendar. Squares ripple in column by column when
 * it scrolls into view, and hovering one shows its day and count.
 */
export function ContributionHeatmap({
  days,
  color = "#39d353",
  cell = 12,
  unit = "contribution",
  className,
}: ContributionHeatmapProps) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.3 });
  const [hover, setHover] = useState<{
    d: HeatmapDay;
    x: number;
    y: number;
  } | null>(null);

  const { weeks, max, total } = useMemo(() => {
    const first = new Date(days[0]?.date ?? Date.now()).getUTCDay();
    const padded: (HeatmapDay | null)[] = [...Array(first).fill(null), ...days];
    const weeks: (HeatmapDay | null)[][] = [];
    for (let i = 0; i < padded.length; i += 7)
      weeks.push(padded.slice(i, i + 7));
    return {
      weeks,
      max: Math.max(1, ...days.map((d) => d.count)),
      total: days.reduce((a, d) => a + d.count, 0),
    };
  }, [days]);

  const level = (n: number) => (n === 0 ? 0 : Math.ceil((n / max) * 4));
  const gap = Math.max(2, Math.round(cell / 4));

  return (
    <div ref={ref} className={`relative ${className ?? ""}`}>
      <p className="mb-2 text-sm">
        <span className="font-semibold">{total.toLocaleString()}</span>{" "}
        <span className="opacity-60">{unit}s in the last year</span>
      </p>
      <div
        className="flex"
        style={{ gap }}
        role="img"
        aria-label={`${total} ${unit}s over ${days.length} days`}
        onPointerLeave={() => setHover(null)}
      >
        {weeks.map((w, wi) => (
          <div key={wi} className="flex flex-col" style={{ gap }}>
            {w.map((d, di) =>
              d ? (
                <motion.span
                  key={d.date}
                  className="block rounded-[3px]"
                  style={{
                    width: cell,
                    height: cell,
                    background: level(d.count)
                      ? `color-mix(in srgb, ${color} ${[0, 30, 55, 78, 100][level(d.count)]}%, transparent)`
                      : "color-mix(in srgb, currentColor 9%, transparent)",
                  }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={seen ? { scale: 1, opacity: 1 } : {}}
                  transition={{
                    delay: wi * 0.012 + di * 0.02,
                    type: "spring",
                    stiffness: 500,
                    damping: 26,
                  }}
                  whileHover={{ scale: 1.35 }}
                  onPointerEnter={(e) => {
                    const box = ref.current!.getBoundingClientRect();
                    const r = e.currentTarget.getBoundingClientRect();
                    setHover({
                      d,
                      x: r.left - box.left + r.width / 2,
                      y: r.top - box.top,
                    });
                  }}
                />
              ) : (
                <span key={di} style={{ width: cell, height: cell }} />
              ),
            )}
          </div>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-end gap-1 text-[11px] opacity-60">
        Less
        {[0, 1, 2, 3, 4].map((l) => (
          <span
            key={l}
            className="rounded-[3px]"
            style={{
              width: cell * 0.85,
              height: cell * 0.85,
              background: l
                ? `color-mix(in srgb, ${color} ${[0, 30, 55, 78, 100][l]}%, transparent)`
                : "color-mix(in srgb, currentColor 9%, transparent)",
            }}
          />
        ))}
        More
      </div>
      {hover && (
        <span
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-lg bg-[#0a0a0a] px-2.5 py-1 text-[11px] whitespace-nowrap text-white"
          style={{ left: hover.x, top: hover.y - 6 }}
        >
          <b>{hover.d.count || "No"}</b> {unit}
          {hover.d.count === 1 ? "" : "s"} ·{" "}
          {new Date(hover.d.date).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "short",
            timeZone: "UTC",
          })}
        </span>
      )}
    </div>
  );
}
