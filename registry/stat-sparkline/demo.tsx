"use client";

import { StatSparkline } from "./stat-sparkline";

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center gap-4 p-6 text-[#0a0a0a] dark:text-[#f5f5f5]">
      <StatSparkline
        className="w-[260px] bg-white dark:bg-[#121212]"
        label="Monthly revenue"
        format={(n) => `$${Math.round(n).toLocaleString()}`}
        data={[
          8200, 8900, 8600, 9800, 10400, 9900, 11800, 12600, 12100, 14200,
          15100, 16840,
        ]}
      />
    </div>
  );
}
