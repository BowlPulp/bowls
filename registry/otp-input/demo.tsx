"use client";

import { useState } from "react";
import { OtpInput } from "./otp-input";

export default function Demo() {
  const [done, setDone] = useState<string | null>(null);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4">
      <OtpInput length={5} onComplete={setDone} />
      <span className="font-mono text-xs text-[#666] dark:text-[#999999]">
        {done ? `✓ ${done}` : "try pasting 42069"}
      </span>
    </div>
  );
}
