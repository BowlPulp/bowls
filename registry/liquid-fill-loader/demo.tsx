"use client";

import { LiquidFillLoader } from "./liquid-fill-loader";

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center text-[#0a0a0a] dark:text-[#f5f5f5]">
      <LiquidFillLoader text="bowls" size={84} />
    </div>
  );
}
