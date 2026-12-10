"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type TextScrambleProps = {
  text: string;
  /** Run once on mount, on hover, or both. */
  trigger?: "mount" | "hover" | "both";
  /** Milliseconds per frame. */
  speed?: number;
  /** Characters used while scrambling. */
  glyphs?: string;
  className?: string;
};

const DEFAULT_GLYPHS = "!<>-_\\/[]{}—=+*^?#%€$3&@";

export function TextScramble({ text, trigger = "both", speed = 38, glyphs = DEFAULT_GLYPHS, className }: TextScrambleProps) {
  const [output, setOutput] = useState(text);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const run = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    let frame = 0;
    const total = text.length * 3;
    timer.current = setInterval(() => {
      frame++;
      const revealed = Math.floor(frame / 3);
      setOutput(
        text
          .split("")
          .map((ch, i) => (i < revealed || ch === " " ? ch : glyphs[Math.floor(Math.random() * glyphs.length)]))
          .join(""),
      );
      if (frame >= total && timer.current) {
        clearInterval(timer.current);
        setOutput(text);
      }
    }, speed);
  }, [text, speed, glyphs]);

  useEffect(() => {
    if (trigger !== "hover") run();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [run, trigger]);

  return (
    <span
      aria-label={text}
      onMouseEnter={trigger !== "mount" ? run : undefined}
      className={className}
    >
      <span aria-hidden="true">{output}</span>
    </span>
  );
}
