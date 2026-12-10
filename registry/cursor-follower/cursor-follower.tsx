"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export type CursorFollowerProps = {
  children: ReactNode;
  /** Follower colour. */
  color?: string;
  /** Resting diameter, in px. */
  size?: number;
  className?: string;
};

/**
 * A soft blob that trails the cursor on a spring. Over links and buttons it
 * swells to frame them; over anything with a data-cursor="Label" attribute it
 * grows and shows that label. Hidden on touch screens and for reduced motion.
 */
export function CursorFollower({ children, color = "#0a0a0a", size = 16, className }: CursorFollowerProps) {
  const area = useRef<HTMLDivElement>(null);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.6 });
  const [mode, setMode] = useState<{ kind: "rest" | "link" | "label"; label?: string }>({ kind: "rest" });
  const [inside, setInside] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(window.matchMedia("(hover: hover) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const d = mode.kind === "label" ? 86 : mode.kind === "link" ? size * 3 : size;
  return (
    <div
      ref={area}
      className={`relative ${enabled ? "[&_*]:cursor-none cursor-none" : ""} ${className ?? ""}`}
      onPointerMove={(e) => {
        if (!enabled) return;
        const r = area.current!.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
        const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor], a, button");
        if (t?.dataset.cursor) setMode({ kind: "label", label: t.dataset.cursor });
        else if (t) setMode({ kind: "link" });
        else setMode({ kind: "rest" });
      }}
      onPointerEnter={() => setInside(true)}
      onPointerLeave={() => setInside(false)}
    >
      {children}
      {enabled && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 z-50 flex items-center justify-center rounded-full text-[12px] font-semibold text-white"
          style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%", background: color, mixBlendMode: mode.kind === "link" ? "difference" : "normal" }}
          animate={{ width: d, height: d, opacity: inside ? (mode.kind === "link" ? 0.9 : 1) : 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 28 }}
        >
          {mode.kind === "label" && (
            <motion.span initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}>
              {mode.label}
            </motion.span>
          )}
        </motion.span>
      )}
    </div>
  );
}
