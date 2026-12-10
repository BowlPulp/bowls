"use client";

import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

export type Achievement = {
  /** Changes for each unlock, so the same badge can fire twice. */
  id: string | number;
  title: string;
  description?: string;
  /** Shown in the badge. Defaults to a star. */
  icon?: ReactNode;
  /** Points that count up, e.g. 50. */
  xp?: number;
};

export type AchievementToastProps = {
  achievement: Achievement | null;
  /** Called when it has been shown for `duration` ms. */
  onDone?: () => void;
  duration?: number;
  /** Small line above the title. */
  label?: string;
  /** Medal colour: the badge, sparks and points use it. */
  color?: string;
  className?: string;
};

const SPARKS = Array.from({ length: 10 }, (_, i) => {
  const a = (i / 10) * Math.PI * 2;
  return { x: Math.cos(a), y: Math.sin(a), d: 26 + (i % 3) * 8 };
});

function Xp({ to }: { to: number }) {
  const n = useMotionValue(0);
  const text = useTransform(n, (v) => `+${Math.round(v)} XP`);
  useEffect(() => {
    const c = animate(n, to, { duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] });
    return () => c.stop();
  }, [n, to]);
  return <motion.span className="font-mono text-[11px] font-semibold tabular-nums">{text}</motion.span>;
}

/** A game-style unlock: the badge spins in, sparks fly, a shine sweeps across and the points count up. */
export function AchievementToast({ achievement, onDone, duration = 3800, label = "Achievement unlocked", color = "#fbbf24", className }: AchievementToastProps) {
  const reduce = useReducedMotion();
  const done = useRef(onDone);
  useEffect(() => {
    done.current = onDone;
  });
  useEffect(() => {
    if (!achievement) return;
    const t = setTimeout(() => done.current?.(), duration);
    return () => clearTimeout(t);
  }, [achievement, duration]);

  return (
    <div role="status" aria-live="polite" className={`flex justify-center ${className ?? ""}`}>
      <AnimatePresence mode="wait">
        {achievement && (
          <motion.div
            key={achievement.id}
            initial={{ opacity: 0, y: -40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.95, filter: "blur(4px)" }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            className="relative flex w-[300px] max-w-full items-center gap-3.5 overflow-hidden rounded-[20px] bg-[#0a0a0a] dark:bg-[#f5f5f5] p-3 pr-4 text-white dark:text-[#0a0a0a] shadow-[0_20px_44px_-14px_rgba(10,10,10,.55)]"
          >
            <span aria-hidden className="pointer-events-none absolute -top-12 -left-10 size-36 rounded-full opacity-45 blur-2xl" style={{ background: color }} />
            {/* shine */}
            {!reduce && (
              <motion.span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 dark:via-black/15 to-transparent"
                initial={{ left: "-60%" }}
                animate={{ left: "130%" }}
                transition={{ duration: 0.9, delay: 0.35, ease: "easeInOut" }}
              />
            )}

            <span className="relative flex size-12 shrink-0 items-center justify-center">
              {!reduce &&
                SPARKS.map((s, i) => (
                  <motion.span
                    key={i}
                    aria-hidden
                    className="absolute size-1.5 rounded-full"
                    style={{ background: color }}
                    initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
                    animate={{ x: s.x * s.d, y: s.y * s.d, opacity: [0, 1, 0], scale: [0.4, 1, 0.2] }}
                    transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
                  />
                ))}
              <motion.span
                className="relative flex size-12 items-center justify-center rounded-full text-[#0a0a0a] ring-4 ring-white/15 dark:ring-black/10"
                style={{ background: `linear-gradient(140deg, color-mix(in srgb, ${color} 45%, white), ${color} 55%, color-mix(in srgb, ${color} 70%, black))` }}
                initial={reduce ? false : { scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.12 }}
              >
                {achievement.icon ?? (
                  <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden>
                    <path d="m12 2.8 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" />
                  </svg>
                )}
              </motion.span>
            </span>

            <span className="relative min-w-0 flex-1">
              <span className="block truncate font-mono text-[10px] tracking-[.1em] whitespace-nowrap uppercase opacity-60">{label}</span>
              <span className="block truncate text-[15px] font-bold tracking-[-0.01em]">{achievement.title}</span>
              {achievement.description && <span className="block truncate text-[12px] opacity-60">{achievement.description}</span>}
            </span>
            {achievement.xp ? (
              <span className="relative shrink-0 rounded-full px-2.5 py-1 text-[#0a0a0a]" style={{ background: color }}>
                <Xp to={achievement.xp} />
              </span>
            ) : null}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
