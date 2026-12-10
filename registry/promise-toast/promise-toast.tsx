"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

export type PromiseToastStatus = "loading" | "success" | "error";
export type PromiseToastState = {
  status: PromiseToastStatus;
  text: string;
  id: number;
} | null;

export type PromiseToastMessages<T> = {
  loading: string;
  success: string | ((value: T) => string);
  error: string | ((error: unknown) => string);
};

/**
 * Runs a promise and keeps the toast in step with it: loading, then success
 * or error, then it tucks itself away after `hold` ms.
 */
export function usePromiseToast(hold = 2600) {
  const [state, setState] = useState<PromiseToastState>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const run = useRef(0);

  const dismiss = useCallback(() => {
    clearTimeout(timer.current);
    setState(null);
  }, []);

  const toast = useCallback(
    async <T,>(
      task: Promise<T> | (() => Promise<T>),
      messages: PromiseToastMessages<T>,
    ) => {
      clearTimeout(timer.current);
      const id = ++run.current;
      setState({ status: "loading", text: messages.loading, id });
      try {
        const value = await (typeof task === "function" ? task() : task);
        if (run.current === id)
          setState({
            status: "success",
            text:
              typeof messages.success === "function"
                ? messages.success(value)
                : messages.success,
            id,
          });
        return value;
      } catch (err) {
        if (run.current === id)
          setState({
            status: "error",
            text:
              typeof messages.error === "function"
                ? messages.error(err)
                : messages.error,
            id,
          });
        throw err;
      } finally {
        if (run.current === id)
          timer.current = setTimeout(() => setState(null), hold);
      }
    },
    [hold],
  );

  useEffect(() => () => clearTimeout(timer.current), []);
  return { state, toast, dismiss };
}

const SPRING = { type: "spring", stiffness: 420, damping: 32 } as const;

function StatusIcon({
  status,
  color,
}: {
  status: PromiseToastStatus;
  color: string;
}) {
  const reduce = useReducedMotion();
  return (
    <span
      className="relative flex size-[22px] shrink-0 items-center justify-center rounded-full text-white transition-colors duration-300"
      style={{
        background: status === "loading" ? "transparent" : color,
        color: status === "loading" ? color : "#fff",
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {status === "loading" ? (
          <motion.svg
            key="spin"
            viewBox="0 0 24 24"
            className="size-3.5"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1, rotate: reduce ? 0 : 360 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{
              rotate: { repeat: Infinity, duration: 0.8, ease: "linear" },
              default: { duration: 0.15 },
            }}
          >
            <path
              d="M12 3a9 9 0 0 1 9 9"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </motion.svg>
        ) : (
          <motion.svg
            key={status}
            viewBox="0 0 24 24"
            className="size-3.5"
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.4 }}
            transition={SPRING}
          >
            {status === "success" ? (
              <motion.path
                d="M5 12.5 10 17l9-10"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: reduce ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.35, delay: 0.05 }}
              />
            ) : (
              <path
                d="M12 6v7M12 17.5v.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            )}
          </motion.svg>
        )}
      </AnimatePresence>
    </span>
  );
}

export type PromiseToastProps = {
  /** From usePromiseToast(). */
  state: PromiseToastState;
  /** Pill colour for each stage. */
  colors?: Partial<Record<PromiseToastStatus, string>>;
  className?: string;
};

const COLORS: Record<PromiseToastStatus, string> = {
  loading: "#0071e3",
  success: "#34c759",
  error: "#ff3b30",
};

/** A pill that grows from "working on it" into the result, without ever jumping. */
export function PromiseToast({ state, colors, className }: PromiseToastProps) {
  const palette = { ...COLORS, ...colors };
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex justify-center ${className ?? ""}`}
    >
      <AnimatePresence>
        {state && (
          <motion.div
            key="toast"
            layout
            initial={{ opacity: 0, y: -18, scale: 0.85, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -18, scale: 0.85, filter: "blur(4px)" }}
            transition={SPRING}
            style={{ borderRadius: 14 }}
            className="flex items-center gap-2.5 overflow-hidden bg-white py-2.5 pr-4 pl-3 text-[13px] font-medium tracking-[-0.01em] text-[#1d1d1f] shadow-[0_1px_2px_rgba(0,0,0,.05),0_12px_32px_-12px_rgba(0,0,0,.3)] ring-1 ring-black/[.06] dark:bg-[#1c1c1e] dark:text-[#f5f5f7] dark:ring-white/[.08]"
          >
            <motion.span layout="position">
              <StatusIcon status={state.status} color={palette[state.status]} />
            </motion.span>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={state.text}
                layout="position"
                initial={{ opacity: 0, y: 10, filter: "blur(3px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(3px)" }}
                transition={{ duration: 0.22 }}
                className="whitespace-nowrap"
              >
                {state.text}
              </motion.span>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
