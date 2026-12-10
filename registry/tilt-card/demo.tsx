"use client";

import { TiltCard } from "./tilt-card";

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <TiltCard className="flex h-[190px] w-[170px] flex-col justify-between rounded-[18px] bg-white dark:bg-black p-4 shadow-[18px_22px_40px_rgba(10,10,10,.16)]">
        <span className="block size-10 rounded-xl bg-[#0071e3] shadow-[0_8px_18px_-6px_#0071e3]" />
        <span>
          <span className="block text-base font-semibold">Tilt Card</span>
          <span className="mt-1 block font-mono text-[11px] text-[#666] dark:text-[#999999]">
            follow the pointer
          </span>
        </span>
      </TiltCard>
    </div>
  );
}
