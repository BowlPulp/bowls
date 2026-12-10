"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

export type JellyButtonProps = {
  children: ReactNode;
  /** `solid` for the main action, `soft` for secondary, `ghost` for quiet ones. */
  variant?: "solid" | "soft" | "ghost";
  /** Fill colour of the solid variant (and text colour of the others). */
  color?: string;
  /** Text colour of the solid variant. */
  textColor?: string;
  onClick?: () => void;
  className?: string;
};

/**
 * A button that squashes like jelly when you press it and wobbles back when you
 * let go, while still looking clean, with a fine top highlight on solid fills.
 */
export function JellyButton({
  children,
  variant = "solid",
  color = "#0071e3",
  textColor = "#fff",
  onClick,
  className,
}: JellyButtonProps) {
  const look =
    variant === "solid"
      ? {
          background: color,
          color: textColor,
          boxShadow: `inset 0 1px 0 rgba(255,255,255,.22), 0 1px 2px rgba(0,0,0,.12), 0 6px 16px -6px color-mix(in srgb, ${color} 70%, transparent)`,
        }
      : variant === "soft"
        ? { background: `color-mix(in srgb, ${color} 10%, transparent)`, color }
        : { background: "transparent", color };

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scaleX: 1.04, scaleY: 0.97, y: -1 }}
      whileTap={{ scaleX: 1.12, scaleY: 0.86, y: 1 }}
      // Low damping, so it wobbles back like jelly when you let go.
      transition={{ type: "spring", stiffness: 520, damping: 9, mass: 0.8 }}
      style={look}
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-xl px-5 text-[15px] font-medium tracking-[-0.01em] transition-[filter] outline-offset-2 hover:brightness-[1.06] focus-visible:outline-2 focus-visible:outline-current ${variant === "ghost" ? "ring-1 ring-current/20 hover:bg-current/[.05]" : ""} ${className ?? ""}`}
    >
      {children}
    </motion.button>
  );
}
