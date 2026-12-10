"use client";

import { FlipCard } from "./flip-card";

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <FlipCard
        label="Recipe card"
        className="h-[180px] w-[150px]"
        front={
          <span className="flex h-full w-full flex-col justify-between rounded-2xl bg-[#0071e3] p-4 text-left text-white shadow-[0_16px_30px_-10px_rgba(255,92,57,.6)]">
            <span className="font-mono text-[11px] opacity-80">Nº 07</span>
            <span className="text-xl leading-tight font-bold">
              Tap to
              <br />
              flip me
            </span>
          </span>
        }
        back={
          <span className="flex h-full w-full flex-col justify-between rounded-2xl bg-[#3b82f6] p-4 text-left text-white shadow-[0_16px_30px_-10px_rgba(59,130,246,.6)]">
            <span className="font-mono text-[11px] opacity-80">the back</span>
            <span className="text-xl leading-tight font-bold">
              Hello
              <br />
              there.
            </span>
          </span>
        }
      />
    </div>
  );
}
