"use client";

import { useEffect } from "react";
import { ToastStack, useToasts } from "./stacked-toasts";

const MESSAGES = [
  { title: "Deployed", body: "bowls.dev is live · 2s" },
  { title: "Copied", body: "magnetic-dock.tsx" },
  { title: "Added to bowl", body: "Spring Toggle" },
];

export default function Demo() {
  const { toasts, push, dismiss } = useToasts(6000);

  useEffect(() => {
    MESSAGES.forEach((m, i) => setTimeout(() => push(m), 250 + i * 350));
  }, [push]);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5">
      <ToastStack toasts={toasts} onDismiss={dismiss} />
      <button
        type="button"
        onClick={() =>
          push(MESSAGES[Math.floor(Math.random() * MESSAGES.length)])
        }
        className="min-h-10 rounded-full bg-[#0071e3] px-4 text-[13px] font-semibold text-white shadow-[0_8px_20px_-8px_#0071e3] transition-transform hover:brightness-110 active:scale-95"
      >
        Toast me
      </button>
    </div>
  );
}
