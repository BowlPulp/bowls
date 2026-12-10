"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";

export type LeaderRow = { id: string; name: string; score: number; color?: string };

export type LeaderboardProps = {
  rows: LeaderRow[];
  /** Show the top N. */
  limit?: number;
  format?: (n: number) => string;
  className?: string;
};

/**
 * A live ranking. When scores change, rows slide past each other into their
 * new places, and anyone who moved up flashes a green arrow (down, a red one).
 */
export function Leaderboard({ rows, limit = 6, format = (n) => n.toLocaleString(), className }: LeaderboardProps) {
  const sorted = [...rows].sort((a, b) => b.score - a.score).slice(0, limit);
  const prev = useRef<Record<string, number>>({});
  const moves: Record<string, number> = {};
  sorted.forEach((r, i) => {
    if (prev.current[r.id] !== undefined) moves[r.id] = prev.current[r.id] - i;
  });
  // remember this order once it's on screen, ready to compare with the next update
  const order = sorted.map((r) => r.id).join(",");
  useEffect(() => {
    const now: Record<string, number> = {};
    order.split(",").forEach((id, i) => (now[id] = i));
    prev.current = now;
  }, [order]);
  const top = sorted[0]?.score || 1;

  return (
    <ol className={`space-y-1.5 ${className ?? ""}`}>
      <AnimatePresence initial={false}>
        {sorted.map((r, i) => {
          const move = moves[r.id] ?? 0;
          return (
            <motion.li
              key={r.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
              className="relative flex items-center gap-3 overflow-hidden rounded-xl px-3 py-2.5"
            >
              <motion.span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 rounded-xl"
                style={{ background: r.color ?? "currentColor", opacity: 0.12 }}
                animate={{ width: `${(r.score / top) * 100}%` }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
              />
              <span className={`relative w-6 text-center font-mono text-sm font-semibold ${i === 0 ? "" : "opacity-50"}`}>{i === 0 ? "★" : i + 1}</span>
              <span className="relative size-7 shrink-0 rounded-full" style={{ background: r.color ?? "currentColor" }} />
              <span className="relative flex-1 truncate font-medium">{r.name}</span>
              <AnimatePresence>
                {move !== 0 && (
                  <motion.span
                    key={`${r.id}-${r.score}`}
                    className="relative font-mono text-xs font-bold"
                    style={{ color: move > 0 ? "#16a34a" : "#dc2626" }}
                    initial={{ opacity: 0, y: move > 0 ? 8 : -8 }}
                    animate={{ opacity: [0, 1, 1, 0], y: 0 }}
                    transition={{ duration: 1.6, times: [0, 0.15, 0.75, 1] }}
                  >
                    {move > 0 ? `▲${move}` : `▼${-move}`}
                  </motion.span>
                )}
              </AnimatePresence>
              <span className="relative w-16 text-right font-mono text-sm tabular-nums">{format(r.score)}</span>
            </motion.li>
          );
        })}
      </AnimatePresence>
    </ol>
  );
}
