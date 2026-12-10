"use client";

import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

export type StackToastKind = "success" | "info" | "error";
export type StackToast = { id: number; title: string; body?: string; kind?: StackToastKind };

type Timer = { handle?: ReturnType<typeof setTimeout>; due: number; left: number };

/** A toast queue whose timers can pause, e.g. while the stack is open. */
export function useToastQueue(duration = 5000) {
  const [toasts, setToasts] = useState<StackToast[]>([]);
  const next = useRef(1);
  const timers = useRef(new Map<number, Timer>());
  const paused = useRef(false);

  const dismiss = useCallback((id: number) => {
    setToasts((t) => t.filter((x) => x.id !== id));
    clearTimeout(timers.current.get(id)?.handle);
    timers.current.delete(id);
  }, []);

  const arm = useCallback(
    (id: number, ms: number) => {
      const t: Timer = { due: Date.now() + ms, left: ms };
      if (!paused.current) t.handle = setTimeout(() => dismiss(id), ms);
      timers.current.set(id, t);
    },
    [dismiss],
  );

  const push = useCallback(
    (toast: Omit<StackToast, "id">) => {
      const id = next.current++;
      setToasts((t) => [...t, { ...toast, id }]);
      arm(id, duration);
      return id;
    },
    [arm, duration],
  );

  /** Stop the clocks (true) or start them again where they left off (false). */
  const pause = useCallback(
    (on: boolean) => {
      if (paused.current === on) return;
      paused.current = on;
      timers.current.forEach((t, id) => {
        if (on) {
          clearTimeout(t.handle);
          t.left = Math.max(t.due - Date.now(), 400);
        } else {
          t.due = Date.now() + t.left;
          t.handle = setTimeout(() => dismiss(id), t.left);
        }
      });
    },
    [dismiss],
  );

  useEffect(() => {
    const map = timers.current;
    return () => map.forEach((t) => clearTimeout(t.handle));
  }, []);

  return { toasts, push, dismiss, pause };
}

export type SwipeStackProps = {
  toasts: StackToast[];
  onDismiss: (id: number) => void;
  /** Called with true while the stack is open, so timers can pause. */
  onExpandChange?: (open: boolean) => void;
  /** How many show when collapsed. */
  visible?: number;
  /** Height of one toast, in px. */
  height?: number;
  gap?: number;
  className?: string;
};

/** Badge colour for each kind. */
export const KIND_COLORS: Record<StackToastKind, string> = { success: "#16a34a", info: "#0071e3", error: "#e11d48" };

const ICON: Record<StackToastKind, string> = {
  success: "M5 12.5 10 17l9-10",
  info: "M12 11v6M12 7.5v.5",
  error: "M7 7l10 10M17 7 7 17",
};

/**
 * Toasts that pile up neatly, fan out when you hover or tap, and fly away when
 * you swipe them sideways.
 */
export function SwipeStack({ toasts, onDismiss, onExpandChange, visible = 3, height = 64, gap = 10, className }: SwipeStackProps) {
  const [open, setOpen] = useState(false);
  const [flung, setFlung] = useState(0);
  const shown = open ? toasts : toasts.slice(-visible);
  const count = shown.length;

  const setExpanded = (v: boolean) => {
    setOpen(v);
    onExpandChange?.(v);
  };
  useEffect(() => {
    if (toasts.length === 0 && open) {
      setOpen(false);
      onExpandChange?.(false);
    }
  }, [toasts.length, open, onExpandChange]);

  // Swipes fly off sideways; anything else (timer, × button) just fades.
  useEffect(() => {
    if (!flung) return;
    const t = setTimeout(() => setFlung(0), 300);
    return () => clearTimeout(t);
  }, [flung, toasts]);

  const onDragEnd = (id: number) => (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 90 || Math.abs(info.velocity.x) > 500) {
      setFlung(Math.sign(info.offset.x || info.velocity.x) || 1);
      onDismiss(id);
    }
  };

  return (
    <motion.ol
      aria-live="polite"
      onHoverStart={() => setExpanded(true)}
      onHoverEnd={() => setExpanded(false)}
      onFocus={() => setExpanded(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setExpanded(false)}
      animate={{ height: count === 0 ? 0 : open ? count * height + (count - 1) * gap : height + (count - 1) * 10 }}
      transition={{ type: "spring", stiffness: 380, damping: 34 }}
      className={`relative w-[300px] max-w-full list-none p-0 ${className ?? ""}`}
    >
      <AnimatePresence initial={false} custom={flung}>
        {shown.map((t, i) => {
          const depth = count - 1 - i;
          const kind = t.kind ?? "info";
          return (
            <motion.li
              key={t.id}
              custom={flung}
              layout="position"
              drag="x"
              dragSnapToOrigin
              dragElastic={0.6}
              onDragEnd={onDragEnd(t.id)}
              onTap={() => !open && setExpanded(true)}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{
                opacity: open ? 1 : depth >= visible ? 0 : 1 - depth * 0.18,
                y: open ? -depth * (height + gap) : -depth * 10,
                scale: open ? 1 : 1 - depth * 0.05,
              }}
              exit="gone"
              variants={{
                gone: (dir: number) =>
                  dir ? { x: dir * 340, opacity: 0, transition: { duration: 0.25 } } : { opacity: 0, scale: 0.9, transition: { duration: 0.2 } },
              }}
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
              style={{ zIndex: 50 - depth, height, transformOrigin: "50% 100%" }}
              className="absolute inset-x-0 bottom-0 flex cursor-grab touch-pan-y items-center gap-3 rounded-2xl bg-white dark:bg-[#171717] px-3.5 text-[13px] text-[#0a0a0a] dark:text-white shadow-[0_0_0_1px_rgba(10,10,10,.08),0_12px_28px_-12px_rgba(10,10,10,.35)] dark:shadow-[0_0_0_1px_rgba(255,255,255,.1),0_12px_28px_-12px_rgba(0,0,0,.7)] select-none active:cursor-grabbing"
            >
              <span
                className="flex size-7 shrink-0 items-center justify-center rounded-full text-white"
                style={{ background: KIND_COLORS[kind] }}
              >
                <svg viewBox="0 0 24 24" className="size-3.5" aria-hidden>
                  <path d={ICON[kind]} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="min-w-0 flex-1">
                <b className="block truncate font-semibold">{t.title}</b>
                {t.body && <span className="block truncate text-[12px] text-[#777] dark:text-[#999]">{t.body}</span>}
              </span>
              <button
                type="button"
                aria-label="Dismiss"
                onClick={() => onDismiss(t.id)}
                className="flex size-7 shrink-0 items-center justify-center rounded-full text-[#999] hover:bg-black/5 dark:hover:bg-white/10 hover:text-[#0a0a0a] dark:hover:text-white"
              >
                ×
              </button>
            </motion.li>
          );
        })}
      </AnimatePresence>
    </motion.ol>
  );
}
