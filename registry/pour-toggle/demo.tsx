"use client";

import { PourToggle } from "./pour-toggle";

export default function Demo() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4">
      <PourToggle size={72} />
      <span className="font-mono text-xs text-[#666] dark:text-[#999]">
        click to pour · alt-click for system
      </span>
    </div>
  );
}
