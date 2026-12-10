"use client";

import { HoverCard } from "./hover-card";

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center p-8 text-[#0a0a0a] dark:text-[#f5f5f5]">
      <p className="max-w-[380px] text-[17px] leading-relaxed">
        This week’s bowl was put together by{" "}
        <HoverCard
          card={
            <>
              <span className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-full bg-[#0071e3] font-bold">
                  MR
                </span>
                <span>
                  <span className="block font-semibold">Mia Rossi</span>
                  <span className="block text-xs text-black/55">
                    @mia · motion designer
                  </span>
                </span>
              </span>
              <span className="mt-3 block text-sm text-black/70">
                Makes buttons that feel like jelly. Twelve components in the
                bowl.
              </span>
              <span className="mt-3 flex gap-4 text-xs text-black/60">
                <span>
                  <b className="text-black">12</b> pieces
                </span>
                <span>
                  <b className="text-black">3.4k</b> installs
                </span>
              </span>
            </>
          }
        >
          <a
            href="#mia"
            className="font-semibold underline decoration-dotted underline-offset-4"
          >
            @mia
          </a>
        </HoverCard>
        , who also made the jelly button everyone keeps pressing.
      </p>
    </div>
  );
}
