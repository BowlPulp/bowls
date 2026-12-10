"use client";

import { useEffect } from "react";
import { SwipeStack, useToastQueue, type StackToast } from "./swipe-stack";

const SAMPLES: Omit<StackToast, "id">[] = [
  { title: "Payment received", body: "$129 · Pro lifetime", kind: "success" },
  { title: "New comment", body: "“Love the pour toggle”", kind: "info" },
  { title: "Build failed", body: "Type error in hero.tsx", kind: "error" },
  { title: "Invite accepted", body: "noa@studio.dev joined", kind: "success" },
];

export default function Demo() {
  const { toasts, push, dismiss, pause } = useToastQueue(7000);
  // Keep the demo tidy: at most three at once.
  useEffect(() => {
    if (toasts.length > 3) dismiss(toasts[0].id);
  }, [toasts, dismiss]);

  useEffect(() => {
    const ids = SAMPLES.slice(0, 3).map((s, i) =>
      setTimeout(() => push(s), 300 + i * 450),
    );
    return () => ids.forEach(clearTimeout);
  }, [push]);

  return (
    <div className="flex h-full w-full flex-col items-center justify-end gap-5 px-4 pb-6">
      <SwipeStack toasts={toasts} onDismiss={dismiss} onExpandChange={pause} />
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() =>
            push(SAMPLES[Math.floor(Math.random() * SAMPLES.length)])
          }
          className="min-h-10 rounded-full bg-[#0071e3] px-4 text-[13px] font-semibold text-white shadow-[0_8px_20px_-8px_#0071e3] transition-transform hover:brightness-110 active:scale-95"
        >
          Add toast
        </button>
        <span className="font-mono text-[11px] text-[#888]">
          hover · swipe away
        </span>
      </div>
    </div>
  );
}
