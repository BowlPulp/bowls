"use client";

import { useState } from "react";
import { Gauge } from "./gauge";

export default function Demo() {
  const [heat, setHeat] = useState(62);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 text-[#0a0a0a] dark:text-[#f5f5f5]">
      <Gauge
        value={heat}
        label="Spice level"
        format={(n) => `${Math.round(n)}°`}
      />
      <div className="flex gap-2">
        {[
          ["Mild", 18],
          ["Medium", 55],
          ["Fire", 94],
        ].map(([l, v]) => (
          <button
            key={l}
            type="button"
            onClick={() => setHeat(v as number)}
            className="rounded-full border border-current/20 px-3.5 py-1.5 text-xs font-semibold"
          >
            {l}
          </button>
        ))}
      </div>
    </div>
  );
}
