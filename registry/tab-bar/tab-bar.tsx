"use client";

import { motion } from "motion/react";
import { useId, type ReactNode } from "react";

export type TabBarItem = {
  id: string;
  label: string;
  icon: ReactNode;
  badge?: number;
};

export type TabBarProps = {
  items: TabBarItem[];
  active: string;
  onChange: (id: string) => void;
  /** Colour of the bubble behind the active tab. */
  color?: string;
  className?: string;
};

/**
 * A mobile app's bottom tab bar. A bubble slides to the tab you tap, its icon
 * hops up and its label appears; badges pop in with a bounce.
 */
export function TabBar({
  items,
  active,
  onChange,
  color = "#0071e3",
  className,
}: TabBarProps) {
  const uid = useId();
  return (
    <nav
      aria-label="Tabs"
      className={`flex items-center justify-between gap-1 rounded-[26px] p-1.5 ${className ?? ""}`}
    >
      {items.map((it) => {
        const on = it.id === active;
        return (
          <button
            key={it.id}
            type="button"
            aria-current={on ? "page" : undefined}
            onClick={() => onChange(it.id)}
            className="relative flex h-12 min-w-0 flex-[1_1_auto] items-center justify-center rounded-[20px] px-3 text-sm font-semibold whitespace-nowrap outline-none focus-visible:ring-2 focus-visible:ring-current"
          >
            {on && (
              <motion.span
                layoutId={`${uid}-bubble`}
                className="absolute inset-0 rounded-[20px]"
                style={{ background: color }}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              />
            )}
            <motion.span
              className="relative flex size-6 items-center justify-center"
              style={{ color: on ? "#fff" : undefined }}
              animate={
                on ? { y: [0, -3, 0], scale: [1, 1.08, 1] } : { y: 0, scale: 1 }
              }
              transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {it.icon}
              {!!it.badge && (
                <motion.span
                  key={it.badge}
                  className="absolute -top-1.5 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#ff3b30] px-1 text-[10px] font-bold text-white"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 600, damping: 15 }}
                >
                  {it.badge}
                </motion.span>
              )}
            </motion.span>
            {/* The gap opens first, then the label fades in, so you never see it typed out. */}
            <motion.span
              className="relative overflow-hidden whitespace-nowrap text-white"
              initial={false}
              animate={{ width: on ? "auto" : 0 }}
              transition={{ type: "spring", stiffness: 380, damping: 36 }}
            >
              <motion.span
                className="block pl-1.5"
                initial={false}
                animate={
                  on
                    ? { opacity: 1, x: 0, filter: "blur(0px)" }
                    : { opacity: 0, x: -6, filter: "blur(4px)" }
                }
                transition={
                  on
                    ? { delay: 0.12, duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }
                    : { duration: 0.1 }
                }
              >
                {it.label}
              </motion.span>
            </motion.span>
            {!on && <span className="sr-only">{it.label}</span>}
          </button>
        );
      })}
    </nav>
  );
}
