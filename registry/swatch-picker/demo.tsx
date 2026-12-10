"use client";

import { useState } from "react";
import { SwatchPicker } from "./swatch-picker";

const COLORS = [
  { name: "Blue", value: "#0071e3" },
  { name: "Indigo", value: "#5e5ce6" },
  { name: "Purple", value: "#bf5af2" },
  { name: "Pink", value: "#ff375f" },
  { name: "Orange", value: "#ff9f0a" },
  { name: "Yellow", value: "#ffd60a" },
  { name: "Green", value: "#34c759" },
  { name: "Graphite", value: "#8e8e93" },
];

export default function Demo() {
  const [accent, setAccent] = useState(COLORS[0].value);
  return (
    <div className="flex h-full w-full items-center justify-center p-4 text-[#1d1d1f] dark:text-[#f5f5f7]">
      <div className="rounded-2xl bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,.04),0_8px_24px_-12px_rgba(0,0,0,.18)] ring-1 ring-black/[.06] dark:bg-[#1c1c1e] dark:ring-white/[.08]">
        <SwatchPicker colors={COLORS} value={accent} onChange={setAccent} />
        <div className="mt-4 flex items-center gap-2 border-t border-black/[.06] pt-4 dark:border-white/[.08]">
          <span
            className="rounded-lg px-3 py-1.5 text-[13px] font-medium text-white transition-colors duration-300"
            style={{ background: accent }}
          >
            Save changes
          </span>
          <span
            className="rounded-lg px-3 py-1.5 text-[13px] font-medium transition-colors duration-300"
            style={{
              color: accent,
              background: `color-mix(in srgb, ${accent} 12%, transparent)`,
            }}
          >
            Preview
          </span>
        </div>
      </div>
    </div>
  );
}
