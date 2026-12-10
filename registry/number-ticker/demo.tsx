"use client";

import { useEffect, useState } from "react";
import { NumberTicker } from "./number-ticker";

export default function Demo() {
  const [v, setV] = useState(12480);
  useEffect(() => {
    const t = setInterval(
      () => setV((x) => x + Math.round(Math.random() * 900 + 40)),
      2200,
    );
    return () => clearInterval(t);
  }, []);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#0a0a0a] dark:text-[#f5f5f5]">
      <span className="font-mono text-[11px] tracking-[.08em] uppercase opacity-60">
        bowls served
      </span>
      <NumberTicker
        value={v}
        className="text-[56px] font-bold tracking-[-0.04em] text-[#0071e3]"
      />
      <button
        type="button"
        onClick={() => setV((x) => x * 2)}
        className="mt-2 rounded-full bg-[#0071e3] px-4 py-1.5 text-xs font-semibold text-white"
      >
        Double it
      </button>
    </div>
  );
}
