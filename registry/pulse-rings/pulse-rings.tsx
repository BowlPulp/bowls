import type { ReactNode } from "react";

export type PulseRingsProps = {
  children?: ReactNode;
  /** How many rings are travelling at once. */
  rings?: number;
  lineColor?: string;
  /** Defaults follow light / dark mode (the `dark` class). */
  background?: string;
  /** Seconds for one ring to travel out. */
  speed?: number;
  className?: string;
};

/** Hairline rings that ripple slowly out from the centre, like a quiet radar. */
export function PulseRings({
  children,
  rings = 4,
  lineColor = "var(--line)",
  background = "var(--bg)",
  speed = 8,
  className,
}: PulseRingsProps) {
  return (
    <div
      className={`relative isolate overflow-hidden [--bg:#fafafa] dark:[--bg:#0a0a0b] [--line:rgba(0,0,0,.14)] dark:[--line:rgba(255,255,255,.2)] ${className ?? ""}`}
      style={{ background }}
    >
      <style href="bowls-pulse-rings" precedence="default">
        {`@keyframes bowls-pulse-ring{from{transform:translate(-50%,-50%) scale(.15);opacity:0}15%{opacity:1}to{transform:translate(-50%,-50%) scale(1);opacity:0}}`}
      </style>
      <div aria-hidden="true" className="absolute inset-0">
        {Array.from({ length: rings }, (_, i) => (
          <span
            key={i}
            className="absolute top-1/2 left-1/2 aspect-square w-[max(140%,140vh)] rounded-full border motion-reduce:hidden"
            style={{
              borderColor: lineColor,
              animation: `bowls-pulse-ring ${speed}s cubic-bezier(.2,.6,.4,1) ${(-speed / rings) * i}s infinite`,
            }}
          />
        ))}
      </div>
      <div className="relative h-full">{children}</div>
    </div>
  );
}
