"use client";

import { useRef, useState } from "react";

export type OtpInputProps = {
  length?: number;
  onComplete?: (code: string) => void;
  label?: string;
  /** Focus ring and caret colour. */
  color?: string;
};

/** One-time code input: auto-advances, handles paste and backspace. */
export function OtpInput({
  length = 6,
  onComplete,
  label = "One-time code",
  color = "#0071e3",
}: OtpInputProps) {
  const [digits, setDigits] = useState<string[]>(() => Array(length).fill(""));
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const update = (next: string[]) => {
    setDigits(next);
    if (next.every(Boolean)) onComplete?.(next.join(""));
  };

  const fill = (start: number, value: string) => {
    const chars = value
      .replace(/\D/g, "")
      .slice(0, length - start)
      .split("");
    if (!chars.length) return;
    const next = [...digits];
    chars.forEach((c, i) => (next[start + i] = c));
    update(next);
    refs.current[Math.min(start + chars.length, length - 1)]?.focus();
  };

  return (
    <fieldset className="flex gap-2 border-0 p-0">
      <legend className="sr-only">{label}</legend>
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          aria-label={`Digit ${i + 1}`}
          value={d}
          onChange={(e) => fill(i, e.target.value)}
          onPaste={(e) => {
            e.preventDefault();
            fill(i, e.clipboardData.getData("text"));
          }}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !digits[i] && i > 0) {
              const next = [...digits];
              next[i - 1] = "";
              update(next);
              refs.current[i - 1]?.focus();
            }
            if (e.key === "ArrowLeft") refs.current[i - 1]?.focus();
            if (e.key === "ArrowRight") refs.current[i + 1]?.focus();
          }}
          className="h-14 w-11 rounded-xl bg-white dark:bg-black text-center font-mono text-2xl font-semibold caret-[var(--otp)] outline-none shadow-[inset_0_0_0_1px_rgba(10,10,10,.16)] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,.18)] focus:shadow-[inset_0_0_0_2px_var(--otp)] dark:focus:shadow-[inset_0_0_0_2px_var(--otp)]"
          style={{ ["--otp" as string]: color }}
        />
      ))}
    </fieldset>
  );
}
