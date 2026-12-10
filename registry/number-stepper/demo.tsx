"use client";

import { useState } from "react";
import { NumberStepper } from "./number-stepper";

export default function Demo() {
  const [seats, setSeats] = useState(5);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-4 text-[#1d1d1f] dark:text-[#f5f5f7]">
      <div className="w-full max-w-[340px] rounded-2xl bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,.04),0_8px_24px_-12px_rgba(0,0,0,.18)] ring-1 ring-black/[.06] dark:bg-[#1c1c1e] dark:ring-white/[.08]">
        <div className="flex items-center justify-between gap-4">
          <span>
            <span className="block text-[14px] font-medium">Team seats</span>
            <span className="block text-[12px] text-[#86868b]">
              $12 per seat / month
            </span>
          </span>
          <NumberStepper
            value={seats}
            onChange={setSeats}
            min={1}
            max={50}
            label="Seats"
          />
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-black/[.06] pt-3 text-[13px] dark:border-white/[.08]">
          <span className="text-[#6e6e73] dark:text-[#98989d]">Total</span>
          <span className="font-semibold tabular-nums">
            ${(seats * 12).toLocaleString()}/mo
          </span>
        </div>
      </div>
      <span className="text-center text-[11px] text-[#86868b]">
        Hold + or − to change quickly
      </span>
    </div>
  );
}
