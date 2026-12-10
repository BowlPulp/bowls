"use client";

import { DotGrid } from "./dot-grid";

export default function Demo() {
  return (
    <DotGrid className="h-full w-full text-[#0071e3]">
      <div className="flex h-full items-center justify-center">
        <span className="rounded-xl bg-[#f7f7f7] dark:bg-[#080808] px-4 py-2 text-[15px] font-semibold text-[#0a0a0a] dark:text-[#f5f5f5] shadow-[0_0_0_10px_#f7f7f7] dark:shadow-[0_0_0_10px_#080808]">
          Move your cursor
        </span>
      </div>
    </DotGrid>
  );
}
