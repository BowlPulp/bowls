"use client";

import { useState } from "react";
import { TicketStub } from "./ticket-stub";

// Sized from the stage width (cqw), with everything inside in em, so it reads
// well in a small tile and fills the full preview.
export default function Demo() {
  const [n, setN] = useState(0);
  return (
    <div className="@container flex h-full w-full flex-col items-center justify-center gap-[1.4em] p-4">
      <TicketStub
        className="aspect-[5/2] w-[clamp(260px,54cqw,520px)] text-[clamp(10px,1.55cqw,16px)] text-[#3a2200]"
        color="#ffe2a8"
        onTear={() => setN((x) => x + 1)}
        stub={
          <div className="flex h-full flex-col items-center justify-center gap-[.3em] pl-[.2em]">
            <span className="font-mono text-[.75em] tracking-[.12em] opacity-60">
              GATE
            </span>
            <span className="text-[2.6em] leading-none font-semibold tracking-[-0.03em]">
              A4
            </span>
            <span className="font-mono text-[.75em] opacity-60">↓ tear</span>
          </div>
        }
      >
        <div className="flex h-full flex-col justify-between p-[1.3em]">
          <span className="font-mono text-[.75em] tracking-[.14em] opacity-60">
            FIELD CONF · SAN FRANCISCO
          </span>
          <span className="text-[2.1em] leading-[1.02] font-semibold tracking-[-0.035em]">
            Keynote pass
          </span>
          <span className="font-mono text-[.75em] tracking-[.06em] opacity-60">
            HALL C · ROW 6 · SEAT 14 · 09:30
          </span>
        </div>
      </TicketStub>
      <span className="font-mono text-[11px] text-[#86868b]">
        {n ? `${n} stub${n > 1 ? "s" : ""} torn` : "drag the stub down"}
      </span>
    </div>
  );
}
