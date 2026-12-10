"use client";

import { Typewriter } from "./typewriter";

const words = [
  { text: "landing pages", color: "#ff5c39" },
  { text: "dashboards", color: "#3b82f6" },
  { text: "side projects", color: "#16a34a" },
  { text: "portfolios", color: "#a855f7" },
];

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <p className="text-center text-[clamp(22px,2.6vw,30px)] leading-snug font-semibold tracking-[-0.03em]">
        Build better
        <br />
        <Typewriter words={words} />
      </p>
    </div>
  );
}
