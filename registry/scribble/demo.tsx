"use client";

import { useState } from "react";
import { Scribble, type ScribbleKind } from "./scribble";

const KINDS: ScribbleKind[] = [
  "circle",
  "underline",
  "box",
  "strike",
  "double",
];

export default function Demo() {
  const [kind, setKind] = useState<ScribbleKind>("circle");
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-6 p-6 text-center">
      <h3 className="text-[clamp(28px,3.6vw,42px)] leading-[1.1] font-bold tracking-[-0.045em]">
        Components you’ll{" "}
        <Scribble key={kind} kind={kind} color="#0071e3">
          actually
        </Scribble>{" "}
        use.
      </h3>
      <div className="flex flex-wrap justify-center gap-1.5 font-mono text-[11px]">
        {KINDS.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setKind(k)}
            className={`rounded-full px-2.5 py-1 ${k === kind ? "bg-[#0071e3] text-white" : "text-[#888] hover:text-[#0a0a0a] dark:hover:text-white"}`}
          >
            {k}
          </button>
        ))}
      </div>
    </div>
  );
}
