"use client";

import { useRef } from "react";
import { MorphSubmit } from "./morph-submit";

export default function Demo() {
  const n = useRef(0);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4">
      <MorphSubmit
        className="bg-[#0071e3] text-[15px] font-semibold text-white"
        action={() =>
          new Promise((ok, fail) => {
            n.current += 1;
            // every third try fails, so you can see both endings
            setTimeout(n.current % 3 === 0 ? fail : ok, 1300);
          })
        }
      >
        Send the order
      </MorphSubmit>
      <span className="font-mono text-[11px] text-[#888]">
        every third click fails, on purpose
      </span>
    </div>
  );
}
