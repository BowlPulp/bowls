"use client";

import { motion } from "motion/react";
import { useState } from "react";

export type Bar = { label: string; value: number; color: string };

export type BarChartProps = {
  data: Bar[];
  /** Describes the chart for screen readers. */
  title: string;
  height?: number;
  /** Formats the value in the tooltip. */
  format?: (value: number) => string;
};

/** Bars that grow in on mount, each in its own colour, with a hover tooltip. */
export function BarChart({ data, title, height = 150, format = String }: BarChartProps) {
  const [active, setActive] = useState<number | null>(null);
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <figure className="w-full max-w-[300px]">
      <figcaption className="mb-3 text-[13px] font-semibold">{title}</figcaption>
      <div className="flex items-end gap-2" style={{ height }} role="img" aria-label={`${title}: ${data.map((d) => `${d.label} ${format(d.value)}`).join(", ")}`}>
        {data.map((d, i) => (
          <div key={d.label} className="relative flex h-full flex-1 flex-col justify-end" onPointerEnter={() => setActive(i)} onPointerLeave={() => setActive(null)}>
            {active === i && (
              <span className="absolute -top-7 left-1/2 -translate-x-1/2 rounded-md bg-[#0a0a0a] px-1.5 py-0.5 font-mono text-[11px] whitespace-nowrap text-white dark:bg-[#f5f5f5] dark:text-black">
                {format(d.value)}
              </span>
            )}
            <motion.span
              className="block w-full rounded-t-lg rounded-b-sm"
              style={{ background: d.color, opacity: active === null || active === i ? 1 : 0.35, transition: "opacity .2s" }}
              initial={{ height: 0 }}
              animate={{ height: `${(d.value / max) * 100}%` }}
              transition={{ type: "spring", stiffness: 120, damping: 16, delay: i * 0.06 }}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-2">
        {data.map((d) => (
          <span key={d.label} className="flex-1 text-center font-mono text-[11px] text-[#666] dark:text-[#999]">{d.label}</span>
        ))}
      </div>
    </figure>
  );
}
