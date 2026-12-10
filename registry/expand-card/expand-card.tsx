"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useState, type ReactNode } from "react";

export type ExpandCardItem = {
  id: string;
  title: string;
  /** Short line shown on the closed card. */
  subtitle?: string;
  /** Background of the card (any CSS background). */
  cover: string;
  /** Text colour on the cover. */
  ink?: string;
  /** What appears once the card opens. */
  body: ReactNode;
};

export type ExpandCardsProps = {
  items: ExpandCardItem[];
  className?: string;
};

/**
 * A row of cards. Click one and it grows smoothly into a full panel with more
 * to read; click outside, the ×, or press Escape and it shrinks back into place.
 */
export function ExpandCards({ items, className }: ExpandCardsProps) {
  const [open, setOpen] = useState<string | null>(null);
  const uid = useId();
  const current = items.find((i) => i.id === open);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const spring = { type: "spring", stiffness: 320, damping: 32 } as const;

  return (
    <div className={`relative ${className ?? ""}`}>
      <div className="flex h-full items-center justify-center gap-3">
        {items.map((it) => (
          <motion.button
            key={it.id}
            type="button"
            layoutId={`${uid}-${it.id}`}
            transition={spring}
            onClick={() => setOpen(it.id)}
            aria-expanded={open === it.id}
            className="flex h-[150px] w-[118px] flex-col justify-end rounded-[20px] p-3.5 text-left"
            style={{ background: it.cover, color: it.ink ?? "#fff", visibility: open === it.id ? "hidden" : "visible" }}
          >
            <motion.span layoutId={`${uid}-${it.id}-t`} transition={spring} className="block text-[17px] leading-tight font-bold">
              {it.title}
            </motion.span>
            {it.subtitle && <span className="mt-1 block text-[11px] opacity-80">{it.subtitle}</span>}
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {current && (
          <>
            <motion.div
              key="shade"
              className="absolute inset-0 z-10 rounded-[inherit] bg-black/25 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(null)}
            />
            <motion.div
              key={current.id}
              role="dialog"
              aria-label={current.title}
              layoutId={`${uid}-${current.id}`}
              transition={spring}
              className="absolute inset-4 z-20 m-auto flex max-h-[300px] max-w-[420px] flex-col overflow-hidden rounded-[26px] p-5"
              style={{ background: current.cover, color: current.ink ?? "#fff" }}
            >
              <div className="flex items-start justify-between gap-3">
                <motion.span layoutId={`${uid}-${current.id}-t`} transition={spring} className="block text-[28px] leading-none font-bold tracking-[-0.03em]">
                  {current.title}
                </motion.span>
                <button
                  type="button"
                  aria-label="Close"
                  autoFocus
                  onClick={() => setOpen(null)}
                  className="flex size-8 shrink-0 items-center justify-center rounded-full bg-black/15 text-lg leading-none"
                >
                  ×
                </button>
              </div>
              <motion.div
                className="mt-4 overflow-y-auto text-[14px] leading-relaxed"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.12 } }}
                exit={{ opacity: 0, transition: { duration: 0.08 } }}
              >
                {current.body}
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
