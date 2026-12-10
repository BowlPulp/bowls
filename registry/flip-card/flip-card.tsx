"use client";

import { motion } from "motion/react";
import { useState, type ReactNode } from "react";

export type FlipCardProps = {
  front: ReactNode;
  back: ReactNode;
  /** Accessible name for the card's button. */
  label: string;
  className?: string;
};

/** Click (or press Enter / Space) to flip the card over in 3D. */
export function FlipCard({ front, back, label, className }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);
  const face = "absolute inset-0 [backface-visibility:hidden]";

  return (
    <button
      type="button"
      aria-pressed={flipped}
      aria-label={`${label}: ${flipped ? "showing back" : "showing front"}`}
      onClick={() => setFlipped((f) => !f)}
      className={`relative block [perspective:900px] ${className ?? ""}`}
    >
      <motion.span
        className="relative block h-full w-full [transform-style:preserve-3d]"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 180, damping: 18 }}
      >
        <span className={face}>{front}</span>
        <span className={`${face} [transform:rotateY(180deg)]`}>{back}</span>
      </motion.span>
    </button>
  );
}
