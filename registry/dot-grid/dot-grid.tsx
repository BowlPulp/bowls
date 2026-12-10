"use client";

import { useRef, type ReactNode } from "react";

export type DotGridProps = {
  children?: ReactNode;
  /** Gap between dots, in px. */
  gap?: number;
  /** Dot colour. Defaults to the text colour, so it follows light / dark mode. */
  color?: string;
  /** Radius of the cursor spotlight, in px. */
  spotlight?: number;
  className?: string;
};

/** A quiet dot background whose dots darken near the cursor. */
export function DotGrid({ children, gap = 18, color = "currentColor", spotlight = 140, className }: DotGridProps) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent) => {
    const box = ref.current?.getBoundingClientRect();
    if (!box || !ref.current) return;
    ref.current.style.setProperty("--x", `${e.clientX - box.left}px`);
    ref.current.style.setProperty("--y", `${e.clientY - box.top}px`);
  };

  const dots = `radial-gradient(${color} 1.3px, transparent 1.6px)`;

  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={() => ref.current?.style.setProperty("--x", "-999px")}
      className={`relative overflow-hidden ${className ?? ""}`}
      style={{ ["--x" as string]: "-999px", ["--y" as string]: "-999px" }}
    >
      <div aria-hidden="true" className="absolute inset-0 opacity-25" style={{ backgroundImage: dots, backgroundSize: `${gap}px ${gap}px` }} />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage: dots,
          backgroundSize: `${gap}px ${gap}px`,
          maskImage: `radial-gradient(${spotlight}px circle at var(--x) var(--y), #000, transparent)`,
          WebkitMaskImage: `radial-gradient(${spotlight}px circle at var(--x) var(--y), #000, transparent)`,
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
