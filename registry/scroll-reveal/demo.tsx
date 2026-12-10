"use client";

import { useRef } from "react";
import { ScrollReveal } from "./scroll-reveal";

const ITEMS = [
  "Broth",
  "Noodles",
  "Egg",
  "Chilli oil",
  "Spring onion",
  "Nori",
  "Sesame",
  "Bamboo",
  "Corn",
];

export default function Demo() {
  const box = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={box}
      className="h-full w-full overflow-y-auto overscroll-contain text-[#0a0a0a] dark:text-[#f5f5f5]"
    >
      <div className="flex h-[70%] flex-col items-center justify-center gap-1">
        <span className="text-[22px] font-bold tracking-[-0.02em]">
          Scroll down in here ↓
        </span>
        <span className="font-mono text-[11px] opacity-50">
          each section plays as it arrives
        </span>
      </div>
      {(["rise", "blur", "scale", "slide"] as const).map((fx) => (
        <section key={fx} className="px-6 pb-10">
          <p className="mb-3 font-mono text-[11px] tracking-[.08em] uppercase opacity-50">
            effect=&quot;{fx}&quot;
          </p>
          <ScrollReveal
            root={box}
            effect={fx}
            repeat
            className="grid grid-cols-3 gap-2"
          >
            {ITEMS.slice(0, 6).map((t, i) => (
              <div
                key={t}
                className="rounded-2xl p-4 text-sm font-semibold text-[#0a0a0a]"
                style={{
                  background: [
                    "#ffd166",
                    "#06d6a0",
                    "#8ab4ff",
                    "#ff8fab",
                    "#c3a6ff",
                    "#ffb37a",
                  ][i],
                }}
              >
                {t}
              </div>
            ))}
          </ScrollReveal>
        </section>
      ))}
    </div>
  );
}
