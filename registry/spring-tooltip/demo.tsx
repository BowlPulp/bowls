"use client";

import { SpringTooltip } from "./spring-tooltip";

const TOOLS = [
  { icon: "✎", tip: "Edit the bowl", color: "#0071e3" },
  { icon: "⧉", tip: "Copy the code", color: "#3a86ff" },
  { icon: "♥", tip: "Save for later", color: "#ff3b6b" },
  { icon: "↗", tip: "Share a link", color: "#16a34a" },
];

export default function Demo() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5 text-[#0a0a0a] dark:text-[#f5f5f5]">
      <div className="flex gap-3 rounded-2xl border border-current/10 p-2">
        {TOOLS.map((t) => (
          <SpringTooltip key={t.tip} content={t.tip} color={t.color}>
            <button
              type="button"
              aria-label={t.tip}
              className="flex size-12 items-center justify-center rounded-xl text-xl hover:bg-current/10"
            >
              {t.icon}
            </button>
          </SpringTooltip>
        ))}
      </div>
      <span className="font-mono text-[11px] opacity-50">
        hover and wiggle across a button
      </span>
    </div>
  );
}
