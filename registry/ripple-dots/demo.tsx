"use client";

import { RippleDots } from "./ripple-dots";

export default function Demo() {
  return (
    <RippleDots className="h-full w-full text-[#0071e3]">
      <div className="pointer-events-none flex h-full items-center justify-center">
        <span className="rounded-full bg-[#f7f7f7] px-4 py-2 text-[15px] font-semibold text-[#0a0a0a] shadow-[0_0_0_12px_#f7f7f7] dark:bg-[#080808] dark:text-[#f5f5f5] dark:shadow-[0_0_0_12px_#080808]">
          Click to drop a pebble
        </span>
      </div>
    </RippleDots>
  );
}
