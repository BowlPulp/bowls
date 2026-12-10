"use client";

import { PixelTrail } from "./pixel-trail";

export default function Demo() {
  return (
    <PixelTrail className="h-full w-full bg-[#111014]">
      <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-2 text-white">
        <span className="text-[44px] leading-none font-black tracking-[-0.04em] [text-shadow:0_4px_30px_#111014]">
          PRESS START
        </span>
        <span className="font-mono text-[11px] text-white/60">
          move to paint · it fades on its own
        </span>
      </div>
    </PixelTrail>
  );
}
