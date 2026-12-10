import type { CSSProperties, ReactNode } from "react";

export type FadeGridProps = {
  children?: ReactNode;
  /** Size of one grid square, in px. */
  cell?: number;
  /** Colour of the grid lines. Keep it faint. */
  lineColor?: string;
  /** Defaults follow light / dark mode (the `dark` class). */
  background?: string;
  /** Seconds for the grid to drift one cell. 0 keeps it still. */
  speed?: number;
  className?: string;
};

/** A hairline grid that fades out towards the edges and drifts very slowly. */
export function FadeGrid({
  children,
  cell = 48,
  lineColor = "var(--line)",
  background = "var(--bg)",
  speed = 6,
  className,
}: FadeGridProps) {
  const grid: CSSProperties = {
    inset: -cell,
    backgroundImage: `linear-gradient(${lineColor} 1px, transparent 1px), linear-gradient(90deg, ${lineColor} 1px, transparent 1px)`,
    backgroundSize: `${cell}px ${cell}px`,
    ["--cell" as string]: `${cell}px`,
    animation: speed ? `bowls-fade-grid ${speed}s linear infinite` : undefined,
  };
  return (
    <div
      className={`relative isolate overflow-hidden [--bg:#fafafa] dark:[--bg:#0a0a0b] [--line:rgba(0,0,0,.07)] dark:[--line:rgba(255,255,255,.1)] ${className ?? ""}`}
      style={{ background }}
    >
      <style href="bowls-fade-grid" precedence="default">
        {`@keyframes bowls-fade-grid{to{transform:translate(var(--cell),var(--cell))}}`}
      </style>
      <div
        aria-hidden="true"
        className="absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,#000_20%,transparent_75%)]"
      >
        <div className="absolute motion-reduce:[animation:none]" style={grid} />
      </div>
      <div className="relative h-full">{children}</div>
    </div>
  );
}
