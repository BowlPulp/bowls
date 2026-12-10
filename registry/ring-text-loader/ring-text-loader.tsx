"use client";

import { useId } from "react";

export type RingTextLoaderProps = {
  /** Text that circles the ring, e.g. your brand name. Repeated to fill it. */
  text?: string;
  /** Diameter, in px. */
  size?: number;
  /** Seconds per full turn. */
  speed?: number;
  /** Something small for the middle, like a logo. */
  children?: React.ReactNode;
  className?: string;
};

/**
 * Your brand name set around a slowly turning ring, with a spinner arc
 * chasing the other way inside it. Inherits the text colour.
 */
export function RingTextLoader({ text = "bowls.dev", size = 120, speed = 9, children, className }: RingTextLoaderProps) {
  const id = useId().replace(/:/g, "");
  const r = 44;
  const line = `${text} · `.repeat(Math.max(1, Math.round(56 / (text.length + 3)))).toUpperCase();

  return (
    <div role="status" aria-label={`Loading ${text}`} className={className} style={{ position: "relative", width: size, height: size }}>
      <style href="bowls-ring-text" precedence="default">{`
        @keyframes bowls-spin { to { transform: rotate(360deg) } }
        @media (prefers-reduced-motion: reduce) { .bowls-ring-spin { animation: none !important } }
      `}</style>
      <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
        <defs>
          <path id={id} d={`M50 50 m-${r} 0 a${r} ${r} 0 1 1 ${r * 2} 0 a${r} ${r} 0 1 1 -${r * 2} 0`} />
        </defs>
        <g className="bowls-ring-spin" style={{ transformOrigin: "50% 50%", animation: `bowls-spin ${speed}s linear infinite` }}>
          <text fill="currentColor" fontSize="7.6" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" letterSpacing="1.4">
            <textPath href={`#${id}`} textLength={Math.PI * 2 * r - 2} lengthAdjust="spacing">
              {line}
            </textPath>
          </text>
        </g>
        <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeOpacity=".15" strokeWidth="1.5" />
        <g className="bowls-ring-spin" style={{ transformOrigin: "50% 50%", animation: `bowls-spin ${speed / 6}s cubic-bezier(.6,.1,.4,.9) infinite reverse` }}>
          <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="30 160" />
        </g>
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>{children}</div>
    </div>
  );
}
