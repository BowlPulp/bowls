"use client";

import { motion } from "motion/react";
import { useId, useRef, useState, type ReactNode } from "react";

export type SlidingTab = { id: string; label: ReactNode; content?: ReactNode };

export type SlidingTabsProps = {
  tabs: SlidingTab[];
  /** Start on this tab. */
  defaultTab?: string;
  onChange?: (id: string) => void;
  className?: string;
};

/**
 * Tabs with a pill that glides between them, stretching a little as it goes.
 * The panel underneath slides in from the side you're moving towards.
 * Arrow keys, Home and End move between tabs.
 */
export function SlidingTabs({
  tabs,
  defaultTab,
  onChange,
  className,
}: SlidingTabsProps) {
  const uid = useId();
  const [active, setActive] = useState(defaultTab ?? tabs[0]?.id);
  const prev = useRef(0);
  const index = tabs.findIndex((t) => t.id === active);
  const dir = index >= prev.current ? 1 : -1;

  const pick = (id: string) => {
    prev.current = index;
    setActive(id);
    onChange?.(id);
  };
  const current = tabs[index];

  return (
    <div className={className}>
      <div
        role="tablist"
        className="relative inline-flex rounded-[11px] bg-black/[.05] p-[3px] dark:bg-white/[.08]"
        onKeyDown={(e) => {
          const map: Record<string, number> = {
            ArrowRight: index + 1,
            ArrowLeft: index - 1,
            Home: 0,
            End: tabs.length - 1,
          };
          if (!(e.key in map)) return;
          e.preventDefault();
          const next = tabs[(map[e.key] + tabs.length) % tabs.length];
          pick(next.id);
          document.getElementById(`${uid}-${next.id}`)?.focus();
        }}
      >
        {tabs.map((t) => {
          const on = t.id === active;
          return (
            <button
              key={t.id}
              id={`${uid}-${t.id}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls={`${uid}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => pick(t.id)}
              className="relative h-8 px-4 text-[13px] font-medium tracking-[-0.01em] outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] rounded-[8px]"
            >
              {on && (
                <motion.span
                  layoutId={`${uid}-pill`}
                  className="absolute inset-0 rounded-[8px] bg-white shadow-[0_1px_2px_rgba(0,0,0,.08),0_3px_8px_-2px_rgba(0,0,0,.12)] ring-[.5px] ring-black/[.04] dark:bg-[#636366]"
                  transition={{ type: "spring", stiffness: 500, damping: 38 }}
                />
              )}
              <span
                className={`relative transition-opacity ${on ? "opacity-100" : "opacity-60 hover:opacity-90"}`}
              >
                {t.label}
              </span>
            </button>
          );
        })}
      </div>
      {current?.content !== undefined && (
        <div
          id={`${uid}-panel`}
          role="tabpanel"
          aria-labelledby={`${uid}-${active}`}
          className="relative mt-4 overflow-hidden"
        >
          <motion.div
            key={active}
            initial={{ opacity: 0, x: 12 * dir, filter: "blur(2px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{ type: "spring", stiffness: 400, damping: 36 }}
          >
            {current.content}
          </motion.div>
        </div>
      )}
    </div>
  );
}
