"use client";

import { SwipeDeck } from "./swipe-deck";

const BOWLS = [
  {
    name: "Ramen",
    note: "slow broth, quick hands",
    bg: "#0071e3",
    fg: "#fff",
  },
  { name: "Poke", note: "cold, bright, crunchy", bg: "#06d6a0", fg: "#062b22" },
  { name: "Açaí", note: "purple and proud", bg: "#7b2cbf", fg: "#fff" },
  { name: "Pho", note: "herbs on the side", bg: "#ffd166", fg: "#3a2600" },
  { name: "Bibimbap", note: "stir before you eat", bg: "#3a86ff", fg: "#fff" },
];

export default function Demo() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-6">
      <SwipeDeck
        className="h-[190px] w-[160px]"
        items={BOWLS}
        getKey={(b) => b.name}
        render={(b) => (
          <div
            className="flex h-full w-full flex-col justify-between rounded-[22px] p-4 shadow-[0_18px_40px_-16px_rgba(0,0,0,.45)] select-none"
            style={{ background: b.bg, color: b.fg }}
          >
            <span className="font-mono text-[11px] opacity-75">
              today’s bowl
            </span>
            <span>
              <span className="block text-[26px] leading-none font-bold tracking-[-0.04em]">
                {b.name}
              </span>
              <span className="mt-1.5 block text-xs opacity-80">{b.note}</span>
            </span>
          </div>
        )}
      />
      <span className="font-mono text-[11px] text-[#777]">
        drag and throw · or ← →
      </span>
    </div>
  );
}
