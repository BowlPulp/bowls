"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

export type UndoToastProps = {
  /** What just happened, e.g. 'Deleted "notes.md"'. Change it (or `id`) to restart the timer. */
  message: string | null;
  /** Changes for each new action, so the countdown restarts. */
  id?: string | number;
  /** How long Undo stays possible, in ms. Hovering pauses it. */
  duration?: number;
  onUndo: () => void;
  /** Called when time runs out: make the change permanent here. */
  onExpire: () => void;
  /** Text colour of the Undo button. */
  color?: string;
  className?: string;
};

const R = 9;
const C = 2 * Math.PI * R;

/**
 * "Deleted. Undo?" with a ring that runs down. Hover to pause it; ⌘Z / Ctrl+Z
 * undoes while it's showing.
 */
export function UndoToast({
  message,
  id,
  duration = 5000,
  onUndo,
  onExpire,
  color = "currentColor",
  className,
}: UndoToastProps) {
  const [left, setLeft] = useState(duration);
  const paused = useRef(false);
  const handlers = useRef({ onUndo, onExpire });
  useEffect(() => {
    handlers.current = { onUndo, onExpire };
  });

  useEffect(() => {
    if (!message) return;
    let remaining = duration;
    let last = performance.now();
    let frame = 0;
    setLeft(duration);
    const tick = (now: number) => {
      if (!paused.current) remaining -= now - last;
      last = now;
      setLeft(Math.max(remaining, 0));
      if (remaining <= 0) handlers.current.onExpire();
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    const onKey = (e: KeyboardEvent) => {
      if (
        (e.metaKey || e.ctrlKey) &&
        e.key.toLowerCase() === "z" &&
        !e.shiftKey
      ) {
        e.preventDefault();
        handlers.current.onUndo();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKey);
    };
  }, [message, id, duration]);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex justify-center ${className ?? ""}`}
    >
      <AnimatePresence>
        {message && (
          <motion.div
            key="undo"
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            onHoverStart={() => (paused.current = true)}
            onHoverEnd={() => (paused.current = false)}
            className="flex items-center gap-3 rounded-[14px] bg-white py-2 pr-2 pl-3 text-[13px] font-medium tracking-[-0.01em] text-[#1d1d1f] shadow-[0_1px_2px_rgba(0,0,0,.05),0_12px_32px_-12px_rgba(0,0,0,.3)] ring-1 ring-black/[.06] dark:bg-[#1c1c1e] dark:text-[#f5f5f7] dark:ring-white/[.08]"
          >
            <span className="relative flex size-6 items-center justify-center text-[#86868b]">
              <svg viewBox="0 0 24 24" className="absolute inset-0 -rotate-90">
                <circle
                  cx="12"
                  cy="12"
                  r={R}
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity=".2"
                  strokeWidth="2.5"
                />
                <circle
                  cx="12"
                  cy="12"
                  r={R}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={C}
                  strokeDashoffset={C * (1 - left / duration)}
                />
              </svg>
              <span className="text-[10px] font-semibold text-[#6e6e73] tabular-nums dark:text-[#98989d]">
                {Math.ceil(left / 1000)}
              </span>
            </span>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={String(id ?? message)}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="max-w-[200px] truncate"
              >
                {message}
              </motion.span>
            </AnimatePresence>
            <button
              type="button"
              onClick={onUndo}
              className="flex h-7 items-center gap-1.5 rounded-[8px] bg-black/[.05] px-2.5 font-medium transition-[background-color,transform] hover:bg-black/[.08] active:scale-[.97] dark:bg-white/[.08] dark:hover:bg-white/[.12]"
              style={{ color }}
            >
              Undo{" "}
              <kbd className="font-sans text-[11px] text-[#86868b]">⌘Z</kbd>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
