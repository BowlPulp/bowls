"use client";

import { useState } from "react";
import { BottomSheet } from "./bottom-sheet";

const SIZES = [
  { name: "Small", note: "a snack", price: "$9" },
  { name: "Regular", note: "most people", price: "$13" },
  { name: "Large", note: "seriously hungry", price: "$16" },
];

export default function Demo() {
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState("Regular");
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[inherit] text-[#0a0a0a]">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-full bg-[#0071e3] px-6 py-3 text-[15px] font-semibold text-white"
      >
        Choose size · {size}
      </button>
      <BottomSheet open={open} onClose={() => setOpen(false)} title="Bowl size">
        <div className="mt-2 flex flex-col gap-2">
          {SIZES.map((s) => (
            <button
              key={s.name}
              type="button"
              onClick={() => {
                setSize(s.name);
                setOpen(false);
              }}
              className={`flex items-center justify-between rounded-2xl border-[1.5px] px-4 py-3 text-left ${size === s.name ? "border-[#0071e3] bg-[#0071e3]/8" : "border-black/10"}`}
            >
              <span>
                <span className="block font-semibold">{s.name}</span>
                <span className="text-xs opacity-60">{s.note}</span>
              </span>
              <span className="font-mono text-sm">{s.price}</span>
            </button>
          ))}
        </div>
      </BottomSheet>
    </div>
  );
}
