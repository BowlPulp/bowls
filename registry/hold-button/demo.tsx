"use client";

import { HoldButton } from "./hold-button";

export default function Demo() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4">
      <HoldButton
        doneLabel="Bowl deleted"
        className="min-w-[200px] rounded-full border-[1.5px] border-[#0071e3] px-6 py-3.5 text-[15px] font-semibold text-[#0071e3]"
      >
        Hold to delete bowl
      </HoldButton>
      <span className="font-mono text-[11px] text-[#888]">
        press and hold · let go to cancel
      </span>
    </div>
  );
}
