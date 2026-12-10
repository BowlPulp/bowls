"use client";

import { useRef } from "react";
import { PillNavbar } from "./pill-navbar";

export default function Demo() {
  const box = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={box}
      className="relative h-full w-full overflow-y-auto overscroll-contain bg-[#f3efe6] text-[#0a0a0a]"
    >
      <div className="sticky top-0 z-10 px-3">
        <PillNavbar
          container={box}
          logo={
            <span className="text-[17px] font-bold tracking-[-0.03em]">
              bowls<span className="opacity-40">.dev</span>
            </span>
          }
          links={[
            { label: "Components", href: "#c" },
            { label: "Blocks", href: "#b" },
            { label: "Pricing", href: "#p" },
          ]}
          action={
            <a
              href="#pro"
              className="rounded-full bg-[#0071e3] px-4 py-2 text-sm font-semibold text-white"
            >
              Get Pro
            </a>
          }
        />
      </div>
      <div className="px-8 pt-10">
        <p className="font-mono text-[11px] opacity-50">
          scroll down in here ↓
        </p>
        <h3 className="mt-2 text-[40px] leading-[0.95] font-bold tracking-[-0.05em]">
          The bar gathers
          <br />
          into a pill.
        </h3>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="mt-4 h-24 rounded-2xl bg-black/[.06]" />
        ))}
      </div>
    </div>
  );
}
