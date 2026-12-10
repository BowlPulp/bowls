"use client";

import { AsciiField } from "./ascii-field";

export default function Demo() {
  return (
    <AsciiField className="h-full w-full bg-[#0b1a10] text-[#7dff9b]">
      <div className="pointer-events-none flex h-full items-center justify-center">
        <span className="bg-[#0b1a10] px-3 py-1 font-mono text-[15px] font-semibold tracking-[.08em] text-[#7dff9b] shadow-[0_0_0_10px_#0b1a10]">
          ~/bowls $ hover me_
        </span>
      </div>
    </AsciiField>
  );
}
