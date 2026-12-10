"use client";

import { LetterWaveLoader } from "./letter-wave-loader";

export default function Demo() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 text-[#0071e3]">
      <LetterWaveLoader
        text="bowls.dev"
        className="text-[44px] font-bold tracking-[-0.04em]"
      />
      <span className="font-mono text-[11px] opacity-50">
        warming the broth…
      </span>
    </div>
  );
}
