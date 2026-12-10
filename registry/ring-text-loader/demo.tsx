"use client";

import { RingTextLoader } from "./ring-text-loader";

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center text-[#0071e3]">
      <RingTextLoader text="bowls.dev" size={140}>
        <svg viewBox="0 0 24 24" className="size-7" aria-hidden="true">
          <path d="M2 11h20a10 10 0 0 1-20 0Z" fill="currentColor" />
        </svg>
      </RingTextLoader>
    </div>
  );
}
