"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

export type MegaMenu = {
  label: string;
  /** The panel shown under the bar. Any size: the dropdown resizes to fit it. */
  panel?: ReactNode;
  /** A plain link instead of a menu. */
  href?: string;
};

export type MegaNavbarProps = {
  logo: ReactNode;
  menus: MegaMenu[];
  action?: ReactNode;
  className?: string;
};

/**
 * A Stripe-style navbar. Hover a menu and one dropdown opens; move to the
 * next and the same dropdown glides across, morphing its size while the
 * content slides in from the side you came from.
 */
export function MegaNavbar({ logo, menus, action, className }: MegaNavbarProps) {
  const uid = useId();
  const [open, setOpen] = useState<number | null>(null);
  const [dir, setDir] = useState(0);
  const [x, setX] = useState(0);
  const [mobile, setMobile] = useState(false);
  const [section, setSection] = useState<number | null>(0);
  const bar = useRef<HTMLDivElement>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = (i: number) => {
    clearTimeout(closeTimer.current);
    setDir(open === null ? 0 : i > open ? 1 : -1);
    const t = triggers.current[i];
    const b = bar.current;
    if (t && b) setX(t.getBoundingClientRect().left - b.getBoundingClientRect().left + t.offsetWidth / 2);
    setOpen(i);
  };
  const hide = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(null), 160);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(null);
      setMobile(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div ref={bar} className={`@container relative ${className ?? ""}`} onPointerLeave={hide}>
      <header className="flex items-center justify-between gap-3">
        <div className="min-w-0 shrink-0">{logo}</div>
        <nav aria-label="Main" className="hidden items-center gap-1 @xl:flex">
          {menus.map((m, i) =>
            m.panel ? (
              <button
                key={m.label}
                ref={(el) => {
                  triggers.current[i] = el;
                }}
                type="button"
                aria-expanded={open === i}
                aria-controls={`${uid}-panel`}
                onPointerEnter={() => show(i)}
                onFocus={() => show(i)}
                onClick={() => (open === i ? setOpen(null) : show(i))}
                className={`flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-opacity ${open === null || open === i ? "opacity-100" : "opacity-55"}`}
              >
                {m.label}
                <motion.span aria-hidden="true" animate={{ rotate: open === i ? 180 : 0 }} className="text-[10px] opacity-60">
                  ▾
                </motion.span>
              </button>
            ) : (
              <a key={m.label} href={m.href} onPointerEnter={hide} className="rounded-lg px-3 py-2 text-sm font-medium opacity-70 hover:opacity-100">
                {m.label}
              </a>
            ),
          )}
        </nav>
        <div className="flex shrink-0 items-center gap-1.5">
          {action}
          <button
            type="button"
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            onClick={() => setMobile((m) => !m)}
            className="flex size-9 items-center justify-center rounded-xl hover:bg-current/[.08] @xl:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
              {mobile ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </header>

      {/* narrow widths: the menus become an accordion in one dropdown */}
      <AnimatePresence>
        {mobile && (
          <motion.nav
            aria-label="Main"
            className="absolute inset-x-0 top-full z-20 mt-2 max-h-[min(70vh,520px)] overflow-y-auto rounded-2xl border border-black/10 bg-white p-2 text-[#0a0a0a] shadow-[0_24px_60px_-20px_rgba(0,0,0,.35)] @xl:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
          >
            {menus.map((m, i) =>
              m.panel ? (
                <div key={m.label} className="border-b border-black/5 last:border-0">
                  <button
                    type="button"
                    aria-expanded={section === i}
                    onClick={() => setSection(section === i ? null : i)}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-[16px] font-semibold"
                  >
                    {m.label}
                    <motion.span aria-hidden="true" animate={{ rotate: section === i ? 180 : 0 }} className="text-xs opacity-50">
                      ▾
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {section === i && (
                      <motion.div
                        className="overflow-hidden"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 380, damping: 36 }}
                      >
                        <div className="pb-2 [&>*]:!w-full">{m.panel}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <a key={m.label} href={m.href} className="block rounded-xl px-3 py-3 text-[16px] font-semibold">
                  {m.label}
                </a>
              ),
            )}
          </motion.nav>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            id={`${uid}-panel`}
            className="absolute top-full z-20 hidden pt-3 @xl:block"
            initial={{ opacity: 0, y: 8, rotateX: -12, left: x }}
            animate={{ opacity: 1, y: 0, rotateX: 0, left: x }}
            exit={{ opacity: 0, y: 8, transition: { duration: 0.15 } }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            style={{ x: "-50%", transformPerspective: 800 }}
            onPointerEnter={() => clearTimeout(closeTimer.current)}
          >
            <motion.div layout className="relative overflow-hidden rounded-2xl border border-black/10 bg-white text-[#0a0a0a] shadow-[0_24px_60px_-20px_rgba(0,0,0,.35)]" transition={{ type: "spring", stiffness: 380, damping: 34 }}>
              <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                <motion.div
                  key={open}
                  custom={dir}
                  variants={{
                    in: (d: number) => ({ opacity: 0, x: d * 60 }),
                    shown: { opacity: 1, x: 0 },
                    out: (d: number) => ({ opacity: 0, x: d * -60 }),
                  }}
                  initial="in"
                  animate="shown"
                  exit="out"
                  transition={{ type: "spring", stiffness: 380, damping: 34 }}
                >
                  {menus[open]?.panel}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
