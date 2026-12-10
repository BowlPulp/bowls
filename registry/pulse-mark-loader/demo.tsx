"use client";

import { PulseMarkLoader } from "./pulse-mark-loader";

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#0f1424] text-[#0071e3]">
      <PulseMarkLoader name="bowls.dev">
        <span className="grid size-14 place-items-center rounded-full bg-[#0071e3] text-[#0f1424]">
          <svg viewBox="0 0 24 24" className="size-7" aria-hidden="true">
            <path d="M2 11h20a10 10 0 0 1-20 0Z" fill="currentColor" />
          </svg>
        </span>
      </PulseMarkLoader>
    </div>
  );
}
