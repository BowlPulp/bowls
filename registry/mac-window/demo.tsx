"use client";

import { MacWindow } from "./mac-window";

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <MacWindow title="Release notes" className="w-full max-w-[420px]">
        <div className="space-y-2.5 p-5 text-[13px] leading-relaxed">
          <p className="text-[15px] font-semibold tracking-[-0.01em]">
            Version 4.2
          </p>
          <p className="text-[#6e6e73] dark:text-[#98989d]">
            Faster sync, offline editing and shared views. Hover the lights to
            see their symbols, then try them.
          </p>
          <div className="flex gap-2 pt-1">
            {["Sync", "Offline", "Views"].map((t) => (
              <span
                key={t}
                className="rounded-md bg-black/[.05] px-2 py-0.5 text-[11.5px] font-medium text-[#6e6e73] dark:bg-white/[.08] dark:text-[#98989d]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </MacWindow>
    </div>
  );
}
