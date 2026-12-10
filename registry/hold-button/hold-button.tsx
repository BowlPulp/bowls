"use client";

import { useRef, useState, type ReactNode } from "react";

export type HoldButtonProps = {
  children: ReactNode;
  /** Label once confirmed. */
  doneLabel?: ReactNode;
  /** How long to hold, in ms. */
  duration?: number;
  /** Fill colour while holding. */
  color?: string;
  onConfirm?: () => void;
  className?: string;
};

/**
 * For actions that deserve a moment's thought, like deleting something.
 * Press and hold: a fill sweeps across, and the action only fires once it's full.
 * Let go early and it drains back. Works with Space and Enter too.
 */
export function HoldButton({
  children,
  doneLabel = "Done",
  duration = 1200,
  color = "#0071e3",
  onConfirm,
  className,
}: HoldButtonProps) {
  const [state, setState] = useState<"idle" | "holding" | "done">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const start = () => {
    if (state === "done") return;
    setState("holding");
    timer.current = setTimeout(() => {
      setState("done");
      onConfirm?.();
      setTimeout(() => setState("idle"), 1600);
    }, duration);
  };
  const stop = () => {
    clearTimeout(timer.current);
    setState((s) => (s === "holding" ? "idle" : s));
  };

  return (
    <button
      type="button"
      onPointerDown={start}
      onPointerUp={stop}
      onPointerLeave={stop}
      onKeyDown={(e) =>
        (e.key === " " || e.key === "Enter") &&
        !e.repeat &&
        (e.preventDefault(), start())
      }
      onKeyUp={(e) => (e.key === " " || e.key === "Enter") && stop()}
      onContextMenu={(e) => e.preventDefault()}
      aria-live="polite"
      className={`relative isolate overflow-hidden select-none ${className ?? ""}`}
      style={{ touchAction: "none" }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 origin-left"
        style={{
          background: color,
          transform: `scaleX(${state === "idle" ? 0 : 1})`,
          transition:
            state === "holding"
              ? `transform ${duration}ms linear`
              : "transform .35s cubic-bezier(.3,.7,.3,1)",
        }}
      />
      <span
        className="relative transition-colors"
        style={{ color: state === "idle" ? undefined : "#fff" }}
      >
        {state === "done" ? doneLabel : children}
      </span>
    </button>
  );
}
