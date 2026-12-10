"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState, type ReactNode } from "react";

export type HoverNavLink = { label: string; href: string };

export type HoverNavbarProps = {
  logo: ReactNode;
  links: HoverNavLink[];
  /** href of the current page; gets a dot underneath. */
  current?: string;
  action?: ReactNode;
  className?: string;
};

/**
 * A navbar where a soft highlight follows the cursor from link to link
 * instead of each link lighting up on its own, and the current page keeps a
 * small dot underneath. On narrow widths the links fold into a dropdown,
 * where the same highlight slides between rows.
 */
export function HoverNavbar({
  logo,
  links,
  current,
  action,
  className,
}: HoverNavbarProps) {
  const uid = useId();
  const [hover, setHover] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  return (
    <div className={`@container relative ${className ?? ""}`}>
      <header className="flex items-center justify-between gap-3">
        <div className="min-w-0 shrink-0">{logo}</div>
        <nav
          aria-label="Main"
          className="hidden items-center @2xl:flex"
          onPointerLeave={() => setHover(null)}
        >
          {links.map((l) => {
            const on = l.href === current;
            return (
              <a
                key={l.href}
                href={l.href}
                aria-current={on ? "page" : undefined}
                onPointerEnter={() => setHover(l.href)}
                onFocus={() => setHover(l.href)}
                onBlur={() => setHover(null)}
                className="relative px-3.5 py-2 text-sm font-medium whitespace-nowrap outline-none"
              >
                {hover === l.href && (
                  <motion.span
                    layoutId={`${uid}-hover`}
                    className="absolute inset-0 rounded-xl bg-[#0071e3]/12"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
                <span
                  className={`relative transition-opacity ${on || hover === l.href ? "opacity-100" : "opacity-60"}`}
                >
                  {l.label}
                </span>
                {on && (
                  <motion.span
                    layoutId={`${uid}-dot`}
                    className="absolute -bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-[#0071e3]"
                  />
                )}
              </a>
            );
          })}
        </nav>
        <div className="flex shrink-0 items-center gap-1.5">
          {action}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="flex size-9 items-center justify-center rounded-xl hover:bg-current/[.08] @2xl:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Main"
            className="overflow-hidden @2xl:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
            onPointerLeave={() => setHover(null)}
          >
            <div className="flex flex-col pt-2">
              {links.map((l) => {
                const on = l.href === current;
                return (
                  <a
                    key={l.href}
                    href={l.href}
                    aria-current={on ? "page" : undefined}
                    onPointerEnter={() => setHover(l.href)}
                    onClick={() => setOpen(false)}
                    className="relative flex items-center justify-between px-3 py-2.5 text-[15px] font-medium"
                  >
                    {hover === l.href && (
                      <motion.span
                        layoutId={`${uid}-hover-m`}
                        className="absolute inset-0 rounded-xl bg-[#0071e3]/12"
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 35,
                        }}
                      />
                    )}
                    <span className="relative">{l.label}</span>
                    {on && (
                      <span className="relative size-1.5 rounded-full bg-[#0071e3]" />
                    )}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
