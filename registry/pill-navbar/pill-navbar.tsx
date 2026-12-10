"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState, type ReactNode, type RefObject } from "react";

export type NavLink = { label: string; href: string };

export type PillNavbarProps = {
  logo: ReactNode;
  links: NavLink[];
  /** Call to action on the right. */
  action?: ReactNode;
  /** Scroll distance (px) at which it turns into a floating pill. */
  threshold?: number;
  /** The scrolling element, if it isn't the page. */
  container?: RefObject<HTMLElement | null>;
  className?: string;
};

/**
 * A full-width navbar that, once you scroll, gathers itself into a floating
 * pill with a soft shadow, and spreads back out at the top of the page.
 * When there isn't room for the links, they fold into a menu button.
 * It sizes itself to its own width, so it works in sidebars and phone frames too.
 * Put it in a sticky or fixed wrapper.
 */
export function PillNavbar({ logo, links, action, threshold = 40, container, className }: PillNavbarProps) {
  const { scrollY } = useScroll({ container });
  const [pill, setPill] = useState(false);
  const [menu, setMenu] = useState(false);
  // a little hysteresis so it doesn't flicker right at the threshold
  useMotionValueEvent(scrollY, "change", (y) => setPill((p) => (p ? y > threshold * 0.4 : y > threshold)));

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  const floating = pill || menu;
  return (
    <div className={`@container relative ${className ?? ""}`}>
      <motion.header
        className="mx-auto flex items-center justify-between gap-3"
        initial={false}
        animate={
          floating
            ? { maxWidth: 640, marginTop: 10, paddingLeft: 16, paddingRight: 6, paddingTop: 6, paddingBottom: 6, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.86)", boxShadow: "0 14px 40px -14px rgba(0,0,0,.35)" }
            : { maxWidth: 2000, marginTop: 0, paddingLeft: 20, paddingRight: 14, paddingTop: 14, paddingBottom: 14, borderRadius: 0, backgroundColor: "rgba(255,255,255,0)", boxShadow: "0 0 0 rgba(0,0,0,0)" }
        }
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        style={{ backdropFilter: floating ? "blur(14px)" : "none", WebkitBackdropFilter: floating ? "blur(14px)" : "none" }}
      >
        <div className="min-w-0 shrink-0">{logo}</div>
        <nav aria-label="Main" className="hidden items-center gap-5 text-sm font-medium @xl:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="whitespace-nowrap opacity-70 transition-opacity hover:opacity-100">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1.5">
          {action}
          <button
            type="button"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            onClick={() => setMenu((m) => !m)}
            className="relative size-10 shrink-0 rounded-full hover:bg-black/5 @xl:hidden"
          >
            <motion.span className="absolute left-1/2 h-[1.5px] w-4 -translate-x-1/2 rounded-full bg-current" animate={menu ? { top: 19, rotate: 45 } : { top: 15, rotate: 0 }} />
            <motion.span className="absolute left-1/2 h-[1.5px] w-4 -translate-x-1/2 rounded-full bg-current" animate={menu ? { top: 19, rotate: -45 } : { top: 23, rotate: 0 }} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menu && (
          <motion.nav
            aria-label="Main"
            className="absolute inset-x-0 top-full z-10 mx-auto mt-2 max-w-[640px] overflow-hidden rounded-[24px] bg-white/95 p-2 shadow-[0_20px_50px_-18px_rgba(0,0,0,.35)] backdrop-blur-xl @xl:hidden"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97, transition: { duration: 0.15 } }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
          >
            {links.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setMenu(false)}
                className="flex items-center justify-between rounded-2xl px-4 py-3 text-[17px] font-semibold tracking-[-0.01em] hover:bg-black/5"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.04 * i } }}
              >
                {l.label}
                <span aria-hidden="true" className="opacity-30">
                  →
                </span>
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
