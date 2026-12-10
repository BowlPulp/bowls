"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, type ReactNode } from "react";

export type TrafficLightsProps = {
  onClose?: () => void;
  onMinimize?: () => void;
  onZoom?: () => void;
  /** Grey them out, like a window that isn't focused. */
  inactive?: boolean;
  className?: string;
};

const LIGHTS = [
  {
    key: "close",
    label: "Close",
    color: "#ff5f57",
    ring: "#e0443e",
    glyph: "M3.5 3.5l5 5M8.5 3.5l-5 5",
  },
  {
    key: "minimize",
    label: "Minimize",
    color: "#febc2e",
    ring: "#dea123",
    glyph: "M3 6h6",
  },
  {
    key: "zoom",
    label: "Zoom",
    color: "#28c840",
    ring: "#1aab29",
    glyph: "M4 3.6h4.4V8M8 4.4 3.6 8.4",
  },
] as const;

/** The three macOS window buttons. Their symbols show when you hover the group. */
export function TrafficLights({
  onClose,
  onMinimize,
  onZoom,
  inactive,
  className,
}: TrafficLightsProps) {
  const handlers = { close: onClose, minimize: onMinimize, zoom: onZoom };
  return (
    <div className={`group/lights flex items-center gap-2 ${className ?? ""}`}>
      {LIGHTS.map((l) => (
        <button
          key={l.key}
          type="button"
          aria-label={l.label}
          onClick={handlers[l.key]}
          className="relative flex size-3 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] focus-visible:ring-offset-1"
          style={{
            background: inactive ? undefined : l.color,
            boxShadow: inactive ? undefined : `inset 0 0 0 0.5px ${l.ring}`,
          }}
        >
          {inactive && (
            <span className="absolute inset-0 rounded-full bg-[#dcdcdc] ring-[0.5px] ring-black/10 ring-inset group-hover/lights:hidden dark:bg-[#4a4a4c] dark:ring-white/10" />
          )}
          {inactive && (
            <span
              className="absolute inset-0 hidden rounded-full group-hover/lights:block"
              style={{ background: l.color }}
            />
          )}
          <svg
            viewBox="0 0 12 12"
            className="relative size-[10px] opacity-0 transition-opacity duration-100 group-hover/lights:opacity-100"
            fill="none"
            stroke="rgba(0,0,0,.55)"
            strokeWidth="1.3"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d={l.glyph} />
          </svg>
        </button>
      ))}
    </div>
  );
}

export type MacWindowProps = {
  title?: string;
  children?: ReactNode;
  /** Grey out the lights, like an unfocused window. */
  inactive?: boolean;
  className?: string;
};

/**
 * A macOS-style window with working traffic lights: close fades it away,
 * minimise tucks it down to a pill, zoom grows it to fill its container.
 */
export function MacWindow({
  title = "Untitled",
  children,
  inactive,
  className,
}: MacWindowProps) {
  const [state, setState] = useState<"open" | "closed" | "min">("open");
  const [zoomed, setZoomed] = useState(false);

  return (
    <div className="relative flex size-full items-center justify-center">
      <AnimatePresence mode="popLayout">
        {state === "open" ? (
          <motion.div
            key="window"
            layout
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: "spring", stiffness: 380, damping: 34 }}
            className={`flex flex-col overflow-hidden rounded-[12px] bg-white text-[#1d1d1f] shadow-[0_0_0_0.5px_rgba(0,0,0,.12),0_22px_50px_-14px_rgba(0,0,0,.35)] dark:bg-[#1e1e20] dark:text-[#f5f5f7] dark:shadow-[0_0_0_0.5px_rgba(255,255,255,.12),0_22px_50px_-14px_rgba(0,0,0,.7)] ${
              // zoomed fills the container, so the caller's size classes only apply when it isn't
              zoomed ? "absolute inset-3" : `relative ${className ?? ""}`
            }`}
          >
            <motion.div
              layout="position"
              className="relative flex h-9 shrink-0 items-center border-b border-black/[.06] bg-[#f6f6f6] px-3 dark:border-black/40 dark:bg-[#2a2a2c]"
            >
              <TrafficLights
                inactive={inactive}
                onClose={() => setState("closed")}
                onMinimize={() => setState("min")}
                onZoom={() => setZoomed((z) => !z)}
              />
              <span className="pointer-events-none absolute inset-x-0 text-center text-[12.5px] font-semibold text-[#4d4d4f] dark:text-[#b0b0b4]">
                {title}
              </span>
            </motion.div>
            <motion.div
              layout="position"
              className="min-h-0 flex-1 overflow-auto"
            >
              {children}
            </motion.div>
          </motion.div>
        ) : (
          <motion.button
            key="restore"
            type="button"
            onClick={() => {
              setState("open");
              setZoomed(false);
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className={`flex h-9 items-center gap-2 rounded-full bg-white/80 px-3.5 text-[12.5px] font-medium text-[#1d1d1f] shadow-[0_8px_24px_-10px_rgba(0,0,0,.35)] ring-1 ring-black/[.08] backdrop-blur dark:bg-[#2c2c2e]/80 dark:text-[#f5f5f7] dark:ring-white/[.1] ${
              state === "min" ? "absolute bottom-4" : ""
            }`}
          >
            <span className="size-1.5 rounded-full bg-[#0071e3]" />
            {state === "min" ? `Restore “${title}”` : `Reopen “${title}”`}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
