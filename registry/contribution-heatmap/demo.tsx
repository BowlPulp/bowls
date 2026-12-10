"use client";

import { useMemo } from "react";
import { ContributionHeatmap } from "./contribution-heatmap";

/** Made-up but believable activity: busier on weekdays, with a few streaks. */
function sample(weeks: number) {
  const out = [];
  const start = Date.UTC(2026, 0, 4);
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < weeks * 7; i++) {
    const day = i % 7;
    const streak = Math.sin(i / 9) > 0.4 ? 2 : 1;
    const base = day === 0 || day === 6 ? 0.25 : 1;
    const n = rand() < 0.28 * base ? 0 : Math.round(rand() * 7 * base * streak);
    out.push({
      date: new Date(start + i * 864e5).toISOString().slice(0, 10),
      count: n,
    });
  }
  return out;
}

export default function Demo() {
  const days = useMemo(() => sample(30), []);
  return (
    <div className="flex h-full w-full items-center justify-center p-6 text-[#0a0a0a] dark:text-[#f5f5f5]">
      <ContributionHeatmap days={days} cell={11} unit="component" />
    </div>
  );
}
