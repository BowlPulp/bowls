"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";

export type Crumb = { label: string; href: string };

export type BreadcrumbTrailProps = {
  items: Crumb[];
  /** Show at most this many before folding the middle into "…". */
  max?: number;
  className?: string;
};

/**
 * Breadcrumbs that stay tidy on deep pages: the middle folds into a "…"
 * button that opens the hidden levels as a little menu. Hovering a crumb
 * slides a soft highlight under it.
 */
export function BreadcrumbTrail({
  items,
  max = 4,
  className,
}: BreadcrumbTrailProps) {
  const uid = useId();
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const menu = useRef<HTMLSpanElement>(null);
  const fold = items.length > max;
  const hidden = fold ? items.slice(1, items.length - (max - 2)) : [];
  const shown: (Crumb | "fold")[] = fold
    ? [items[0], "fold", ...items.slice(items.length - (max - 2))]
    : items;

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) =>
      !menu.current?.contains(e.target as Node) && setOpen(false);
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("pointerdown", close);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("pointerdown", close);
      window.removeEventListener("keydown", key);
    };
  }, [open]);

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol
        className="flex flex-wrap items-center gap-0.5 text-sm"
        onPointerLeave={() => setHover(null)}
      >
        {shown.map((c, i) => {
          const last = i === shown.length - 1;
          return (
            <li
              key={c === "fold" ? "fold" : `${i}-${c.href}`}
              className="flex items-center gap-0.5"
            >
              {c === "fold" ? (
                <span ref={menu} className="relative">
                  <button
                    type="button"
                    aria-label={`Show ${hidden.length} more levels`}
                    aria-expanded={open}
                    onClick={() => setOpen((o) => !o)}
                    onPointerEnter={() => setHover(i)}
                    className="relative rounded-lg px-2 py-1 font-semibold tracking-widest"
                  >
                    {hover === i && (
                      <motion.span
                        layoutId={`${uid}-hover`}
                        className="absolute inset-0 rounded-lg bg-[#0071e3]/12"
                      />
                    )}
                    <span className="relative">…</span>
                  </button>
                  <AnimatePresence>
                    {open && (
                      <motion.ul
                        className="absolute top-full left-0 z-10 mt-1.5 min-w-[180px] origin-top-left rounded-xl border border-black/10 bg-white p-1 text-[#0a0a0a] shadow-[0_16px_40px_-14px_rgba(0,0,0,.35)]"
                        initial={{ opacity: 0, scale: 0.9, y: -4 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 30,
                        }}
                      >
                        {hidden.map((h, k) => (
                          <li key={`${k}-${h.href}`}>
                            <a
                              href={h.href}
                              className="flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-black/5"
                              style={{ paddingLeft: 12 + k * 10 }}
                            >
                              <span className="opacity-30">↳</span> {h.label}
                            </a>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </span>
              ) : last ? (
                <span
                  aria-current="page"
                  className="rounded-lg px-2 py-1 font-semibold"
                >
                  {c.label}
                </span>
              ) : (
                <a
                  href={c.href}
                  onPointerEnter={() => setHover(i)}
                  className="relative rounded-lg px-2 py-1 opacity-65 transition-opacity hover:opacity-100"
                >
                  {hover === i && (
                    <motion.span
                      layoutId={`${uid}-hover`}
                      className="absolute inset-0 rounded-lg bg-[#0071e3]/12"
                    />
                  )}
                  <span className="relative">{c.label}</span>
                </a>
              )}
              {!last && (
                <span aria-hidden="true" className="px-0.5 opacity-30">
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
