"use client";

import { TextScramble } from "./text-scramble";

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center p-5">
      <div className="w-full max-w-[340px] overflow-hidden rounded-2xl bg-[#0d1117] shadow-[0_20px_44px_-20px_rgba(0,0,0,.6)]">
        <div className="flex items-center gap-1.5 border-b border-white/[.06] px-3.5 py-2.5">
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
            <span
              key={c}
              className="size-2.5 rounded-full"
              style={{ background: c }}
            />
          ))}
          <span className="ml-2 font-mono text-[10px] text-white/35">
            ~/bowls — zsh
          </span>
        </div>
        <div className="space-y-1.5 px-4 py-4 font-mono text-[13px] text-white/50">
          <p className="truncate">
            <span className="text-white/30">$</span> npx shadcn add
            @bowls/text-scramble
          </p>
          <p className="flex items-baseline gap-2 text-[20px] font-semibold whitespace-nowrap text-[#f5f5f7]">
            <span className="text-[13px] font-normal text-white/30">→</span>
            <TextScramble text="Serving fresh" className="cursor-default" />
            <span className="animate-blink">_</span>
          </p>
          <p className="text-[11px] text-white/30">
            hover the line to scramble it again
          </p>
        </div>
      </div>
    </div>
  );
}
