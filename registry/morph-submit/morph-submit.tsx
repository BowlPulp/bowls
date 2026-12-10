"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, type ReactNode } from "react";

export type MorphSubmitProps = {
  children: ReactNode;
  /** Your async action. Resolve for success, throw for an error. */
  action: () => Promise<unknown>;
  successLabel?: ReactNode;
  errorLabel?: ReactNode;
  className?: string;
};

type State = "idle" | "loading" | "success" | "error";

/**
 * A submit button that tells the whole story itself: it shrinks into a
 * spinning circle while working, then opens back out with a tick (or a shake
 * and a cross if it fails).
 */
export function MorphSubmit({ children, action, successLabel = "Sent", errorLabel = "Try again", className }: MorphSubmitProps) {
  const [state, setState] = useState<State>("idle");

  const run = async () => {
    if (state === "loading") return;
    setState("loading");
    try {
      await action();
      setState("success");
    } catch {
      setState("error");
    }
    setTimeout(() => setState("idle"), 1800);
  };

  const round = state === "loading";
  return (
    <motion.button
      type="button"
      onClick={run}
      layout
      aria-busy={round}
      animate={state === "error" ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
      transition={{ layout: { type: "spring", stiffness: 400, damping: 30 }, x: { duration: 0.4 } }}
      style={{ borderRadius: 999 }}
      className={`relative flex h-12 items-center justify-center overflow-hidden ${round ? "w-12" : "px-7"} ${
        state === "success" ? "!bg-[#16a34a]" : state === "error" ? "!bg-[#dc2626]" : ""
      } ${className ?? ""}`}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={state}
          initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
          transition={{ duration: 0.2 }}
          className="flex items-center gap-2 whitespace-nowrap"
        >
          {state === "loading" ? (
            <motion.span
              aria-label="Working"
              className="block size-5 rounded-full border-2 border-current border-t-transparent"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 0.7, ease: "linear" }}
            />
          ) : state === "success" ? (
            <>
              <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
                <motion.path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.35, delay: 0.1 }} />
              </svg>
              {successLabel}
            </>
          ) : state === "error" ? (
            <>
              <span aria-hidden="true">✕</span> {errorLabel}
            </>
          ) : (
            children
          )}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
