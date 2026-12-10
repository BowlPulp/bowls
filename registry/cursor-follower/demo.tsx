"use client";

import { CursorFollower } from "./cursor-follower";

export default function Demo() {
  return (
    <CursorFollower className="h-full w-full" color="#0071e3">
      <div className="flex h-full flex-col items-center justify-center gap-6 p-6 text-[#0a0a0a] dark:text-[#f5f5f5]">
        <div className="flex gap-6 text-[15px] font-semibold">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        <div
          data-cursor="View"
          className="flex h-[120px] w-[220px] items-end rounded-[22px] bg-[#ffd166] p-4 text-[22px] font-bold tracking-[-0.03em] text-[#0a0a0a]"
        >
          Case study
        </div>
        <span className="font-mono text-[11px] opacity-50">
          move around · hover the links and the card
        </span>
      </div>
    </CursorFollower>
  );
}
