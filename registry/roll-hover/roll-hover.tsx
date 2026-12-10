"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState, type ElementType } from "react";

export type RollHoverProps = {
  text: string;
  /** Render as a link, button or plain text. */
  as?: ElementType;
  href?: string;
  /** Seconds between letters. */
  stagger?: number;
  className?: string;
};

/**
 * Hover and each letter rolls up and out while a fresh copy rolls in from
 * below, one after another. Great for nav links and buttons.
 */
export function RollHover({
  text,
  as: Tag = "span",
  href,
  stagger = 0.025,
  className,
}: RollHoverProps) {
  const [on, setOn] = useState(false);
  const reduce = useReducedMotion();
  const chars = Array.from(text);
  const spring = { type: "spring", stiffness: 420, damping: 30 } as const;

  return (
    <Tag
      href={href}
      aria-label={text}
      onPointerEnter={() => setOn(true)}
      onPointerLeave={() => setOn(false)}
      onFocus={() => setOn(true)}
      onBlur={() => setOn(false)}
      className={`relative inline-flex leading-[1.15] ${className ?? ""}`}
    >
      <span className="relative inline-flex overflow-hidden">
        {chars.map((c, i) => (
          <span
            key={i}
            aria-hidden
            className="relative inline-block whitespace-pre"
          >
            <motion.span
              className="inline-block"
              animate={{ y: on && !reduce ? "-110%" : "0%" }}
              transition={{ ...spring, delay: i * stagger }}
            >
              {c}
            </motion.span>
            <motion.span
              className="absolute inset-x-0 top-0 inline-block"
              initial={false}
              animate={{ y: on && !reduce ? "0%" : "110%" }}
              transition={{ ...spring, delay: i * stagger }}
            >
              {c}
            </motion.span>
          </span>
        ))}
      </span>
    </Tag>
  );
}
