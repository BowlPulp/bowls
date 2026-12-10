"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

export type HoverCardProps = {
  /** The link or name people hover. */
  children: ReactNode;
  /** The preview card. */
  card: ReactNode;
  /** ms before it opens, so passing the cursor over doesn't flash it. */
  openDelay?: number;
  /** ms before it closes, so you can move into the card. */
  closeDelay?: number;
  className?: string;
};

/**
 * A rich preview that blooms out of a link after a short hover, like profile
 * cards on social sites. You can move the cursor into it to click things;
 * it opens on keyboard focus too.
 */
export function HoverCard({ children, card, openDelay = 350, closeDelay = 200, className }: HoverCardProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [above, setAbove] = useState(false);
  const wrap = useRef<HTMLSpanElement>(null);
  const t = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = () => {
    clearTimeout(t.current);
    t.current = setTimeout(() => {
      const r = wrap.current?.getBoundingClientRect();
      setAbove(!!r && window.innerHeight - r.bottom < 260);
      setOpen(true);
    }, openDelay);
  };
  const hide = () => {
    clearTimeout(t.current);
    t.current = setTimeout(() => setOpen(false), closeDelay);
  };
  useEffect(() => () => clearTimeout(t.current), []);

  return (
    <span ref={wrap} className={`relative inline-block ${className ?? ""}`} onPointerEnter={show} onPointerLeave={hide} onFocus={show} onBlur={hide}>
      <span aria-describedby={open ? id : undefined}>{children}</span>
      <AnimatePresence>
        {open && (
          <motion.span
            id={id}
            role="tooltip"
            className={`absolute left-1/2 z-20 block w-[280px] ${above ? "bottom-full mb-2.5 origin-bottom" : "top-full mt-2.5 origin-top"}`}
            style={{ x: "-50%" }}
            initial={{ opacity: 0, scale: 0.92, y: above ? 6 : -6, filter: "blur(6px)" }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.96, filter: "blur(4px)", transition: { duration: 0.12 } }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
          >
            <span className="block rounded-2xl border border-black/10 bg-white p-4 text-left text-[#0a0a0a] shadow-[0_20px_50px_-16px_rgba(0,0,0,.35)]">{card}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
