"use client";

import { SilkWaves } from "./silk-waves";

export default function Demo() {
  return (
    <SilkWaves className="h-full w-full bg-[#0c0a14]">
      <div className="pointer-events-none flex h-full items-center justify-center">
        <span className="text-[clamp(30px,5vw,52px)] font-bold tracking-[-0.04em] text-white">
          Smooth as <span className="font-serif font-normal italic">silk.</span>
        </span>
      </div>
    </SilkWaves>
  );
}
