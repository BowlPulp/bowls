"use client";

import { LifeGrid } from "./life-grid";

export default function Demo() {
  return (
    <LifeGrid
      className="h-full w-full bg-[#0a0a0a]"
      cell={9}
      gap={1}
      speed={12}
    >
      <div className="pointer-events-none flex h-full items-end justify-center p-5">
        <span className="rounded-full bg-[#0a0a0a] px-3.5 py-1.5 font-mono text-[12px] text-[#e8d3a8] shadow-[0_0_0_1px_#e8d3a855]">
          move to draw · life does the rest
        </span>
      </div>
    </LifeGrid>
  );
}
