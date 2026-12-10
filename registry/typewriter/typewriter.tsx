"use client";

import { useEffect, useState } from "react";

export type TypewriterProps = {
  words: { text: string; color: string }[];
  /** ms per typed character. */
  typeSpeed?: number;
  /** ms per deleted character. */
  deleteSpeed?: number;
  /** ms a finished word stays up. */
  hold?: number;
};

/** Types a word, holds it, deletes it, moves on. Each word brings its own colour. */
export function Typewriter({ words, typeSpeed = 70, deleteSpeed = 35, hold = 1300 }: TypewriterProps) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const word = words[index % words.length];

  useEffect(() => {
    const full = length === word.text.length;
    const delay = deleting ? deleteSpeed : full ? hold : typeSpeed;
    const timer = setTimeout(() => {
      if (!deleting && full) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else setLength((l) => l + (deleting ? -1 : 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [length, deleting, word, typeSpeed, deleteSpeed, hold]);

  return (
    <span className="inline-flex items-baseline" aria-live="polite">
      <span className="sr-only">{word.text}</span>
      <span
        aria-hidden="true"
        className="rounded-lg px-2 transition-colors duration-300"
        style={{ background: `color-mix(in srgb, ${word.color} 22%, transparent)`, color: word.color }}
      >
        {word.text.slice(0, length) || "​"}
      </span>
      <span aria-hidden="true" className="ml-0.5 inline-block h-[0.9em] w-[3px] animate-pulse self-center rounded-full" style={{ background: word.color }} />
    </span>
  );
}
