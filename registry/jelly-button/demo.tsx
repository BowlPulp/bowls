"use client";

import { JellyButton } from "./jelly-button";

export default function Demo() {
  return (
    <div className="flex h-full w-full flex-wrap content-center items-center justify-center gap-3 p-6 text-[#1d1d1f] dark:text-[#f5f5f7]">
      <JellyButton>
        Start free trial
        <span aria-hidden>→</span>
      </JellyButton>
      <JellyButton variant="soft">Book a demo</JellyButton>
      <JellyButton variant="ghost" color="currentColor">
        Docs
      </JellyButton>
    </div>
  );
}
