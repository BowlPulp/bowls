"use client";

import { MarkerHighlight } from "./marker-highlight";

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center p-8 text-[#0a0a0a] dark:text-[#f5f5f5]">
      <p className="max-w-[420px] text-[26px] leading-snug font-semibold tracking-[-0.02em]">
        Good UI is mostly{" "}
        <MarkerHighlight className="dark:text-[#0a0a0a]">
          small decisions
        </MarkerHighlight>
        , made with care, again and{" "}
        <MarkerHighlight
          color="#a5f3c4"
          delay={0.7}
          className="dark:text-[#0a0a0a]"
        >
          again and again.
        </MarkerHighlight>
      </p>
    </div>
  );
}
