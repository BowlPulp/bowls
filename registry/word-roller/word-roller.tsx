"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

export type WordRollerProps = {
  /** The words to cycle through. */
  words: string[];
  /** ms each word stays. */
  interval?: number;
  className?: string;
};

/**
 * One word in a sentence that keeps changing: the old word rolls up and out,
 * the new one rolls in, and the space around it stretches to fit.
 */
export function WordRoller({
  words,
  interval = 2200,
  className,
}: WordRollerProps) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (words.length < 2) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);

  return (
    <motion.span
      layout
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={`relative -my-[0.12em] inline-flex overflow-hidden py-[0.12em] align-bottom ${className ?? ""}`}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[i]}
          initial={
            reduce
              ? { opacity: 0 }
              : { y: "100%", opacity: 0, filter: "blur(6px)" }
          }
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={
            reduce
              ? { opacity: 0 }
              : { y: "-100%", opacity: 0, filter: "blur(6px)" }
          }
          transition={{ type: "spring", stiffness: 260, damping: 26 }}
          className="inline-block whitespace-nowrap"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </motion.span>
  );
}
