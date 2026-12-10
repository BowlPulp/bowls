"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useId, useState, type ReactNode } from "react";

export type SpringTooltipProps = {
  /** The tooltip's text or content. */
  content: ReactNode;
  /** The thing being described. Should be focusable, like a button or link. */
  children: ReactNode;
  /** Tooltip background. */
  color?: string;
  className?: string;
};

/**
 * A tooltip that pops up on a spring and leans after the cursor as you move
 * across the trigger, like it's hanging from a thread. Shows on focus too.
 */
export function SpringTooltip({ content, children, color = "#0a0a0a", className }: SpringTooltipProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const x = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 14 });
  const rotate = useTransform(sx, [-60, 60], [-10, 10]);
  const shift = useTransform(sx, [-60, 60], [-14, 14]);

  return (
    <span
      className={`relative inline-flex ${className ?? ""}`}
      onPointerEnter={() => setOpen(true)}
      onPointerLeave={() => {
        setOpen(false);
        x.set(0);
      }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - (r.left + r.width / 2));
      }}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      aria-describedby={open ? id : undefined}
    >
      {children}
      <AnimatePresence>
        {open && (
          <motion.span
            id={id}
            role="tooltip"
            className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-3 origin-bottom"
            style={{ x: shift, rotate, translateX: "-50%" }}
            initial={{ opacity: 0, scale: 0.5, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 4, transition: { duration: 0.12 } }}
            transition={{ type: "spring", stiffness: 500, damping: 22 }}
          >
            <span className="relative block rounded-xl px-3 py-1.5 text-[13px] font-medium whitespace-nowrap text-white" style={{ background: color }}>
              {content}
              <span aria-hidden="true" className="absolute top-full left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45" style={{ background: color }} />
            </span>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
