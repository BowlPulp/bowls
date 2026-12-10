"use client";

import { WarpStars } from "./warp-stars";

export default function Demo() {
  return (
    <WarpStars className="h-full w-full cursor-pointer bg-[radial-gradient(ellipse_at_center,#14112b_0%,#05050a_70%)]">
      <div className="pointer-events-none flex h-full items-end justify-center p-5">
        <span className="rounded-full border border-white/20 bg-black/40 px-3.5 py-1.5 font-mono text-[12px] text-white/80 backdrop-blur">
          press and hold to warp
        </span>
      </div>
    </WarpStars>
  );
}
