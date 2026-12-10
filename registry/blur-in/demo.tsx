"use client";

import { useState } from "react";
import { BlurIn } from "./blur-in";

export default function Demo() {
  const [k, setK] = useState(0);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-6 text-center">
      <h3
        key={k}
        className="max-w-[20ch] text-[clamp(24px,3vw,38px)] leading-[1.02] font-bold tracking-[-0.045em]"
      >
        <BlurIn text="Good interfaces come into" />{" "}
        <span className="text-[#0071e3]">
          <BlurIn text="focus." delay={0.45} />
        </span>
      </h3>
      <p
        key={`p${k}`}
        className="max-w-[34ch] text-[14px] text-[#666] dark:text-[#999]"
      >
        <BlurIn
          text="One letter at a time, if you like."
          by="letter"
          delay={0.6}
        />
      </p>
      <button
        type="button"
        onClick={() => setK((n) => n + 1)}
        className="font-mono text-[11px] text-[#888] underline underline-offset-4"
      >
        replay
      </button>
    </div>
  );
}
