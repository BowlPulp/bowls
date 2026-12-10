"use client";

import type { ReactNode } from "react";

export type ShimmerTextProps = {
  children: ReactNode;
  /** Seconds for one sweep. */
  duration?: number;
  /** Width of the light band, as a percentage of the text. */
  spread?: number;
  /** [text colour, highlight colour]. Defaults follow light and dark mode. */
  colors?: [string, string];
  className?: string;
};

/**
 * A soft band of light that sweeps across the text, like a "thinking…" label
 * or a shiny headline. Pure CSS; it stops for reduced motion.
 */
export function ShimmerText({ children, duration = 2.2, spread = 18, colors, className }: ShimmerTextProps) {
  return (
    <span
      className={`inline-block bg-clip-text text-transparent motion-safe:animate-[shimmer-text_var(--shimmer-duration)_linear_infinite] [background-image:linear-gradient(110deg,var(--shimmer-base)_calc(50%-var(--shimmer-spread)),var(--shimmer-light)_50%,var(--shimmer-base)_calc(50%+var(--shimmer-spread)))] [background-size:250%_100%] [background-position:100%_0] [--shimmer-base:#8a8a8a] [--shimmer-light:#0a0a0a] dark:[--shimmer-base:#6f6f6f] dark:[--shimmer-light:#ffffff] ${className ?? ""}`}
      style={{
        ["--shimmer-duration" as string]: `${duration}s`,
        ["--shimmer-spread" as string]: `${spread}%`,
        ...(colors ? { ["--shimmer-base" as string]: colors[0], ["--shimmer-light" as string]: colors[1] } : {}),
      }}
    >
      {children}
      <style>{`@keyframes shimmer-text{from{background-position:100% 0}to{background-position:0% 0}}`}</style>
    </span>
  );
}
