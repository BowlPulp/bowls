"use client";

import type { ReactNode } from "react";

export type PulseMarkLoaderProps = {
  /** Your logo mark, shown in the middle. */
  children?: ReactNode;
  /** Brand name under the mark. Leave it out for just the mark. */
  name?: string;
  /** Number of rings. */
  rings?: number;
  /** Seconds for one ring to spread out. */
  duration?: number;
  /** Ring colour. Defaults to the text colour. */
  color?: string;
  className?: string;
};

/**
 * A logo mark breathing in the middle while soft rings ripple out from it,
 * like sonar. Calm enough for a splash screen.
 */
export function PulseMarkLoader({ children, name, rings = 3, duration = 2.4, color = "currentColor", className }: PulseMarkLoaderProps) {
  return (
    <div role="status" aria-label={name ? `Loading ${name}` : "Loading"} className={`inline-flex flex-col items-center gap-5 ${className ?? ""}`}>
      <style href="bowls-pulse-mark" precedence="default">{`
        @keyframes bowls-pulse-ring { 0% { transform: scale(.55); opacity: .55 } 100% { transform: scale(2.3); opacity: 0 } }
        @keyframes bowls-pulse-breathe { 0%, 100% { transform: scale(1) } 50% { transform: scale(.92) } }
        @keyframes bowls-pulse-name { 0%, 100% { opacity: .35; letter-spacing: .28em } 50% { opacity: 1; letter-spacing: .36em } }
        @media (prefers-reduced-motion: reduce) { .bowls-pulse * { animation: none !important } }
      `}</style>
      <div className="bowls-pulse relative grid size-16 place-items-center">
        {Array.from({ length: rings }, (_, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="absolute inset-0 rounded-full"
            style={{ border: `1.5px solid ${color}`, animation: `bowls-pulse-ring ${duration}s cubic-bezier(.2,.6,.3,1) ${(i * duration) / rings}s infinite`, opacity: 0 }}
          />
        ))}
        <span className="relative grid size-full place-items-center" style={{ animation: `bowls-pulse-breathe ${duration}s ease-in-out infinite` }}>
          {children}
        </span>
      </div>
      {name && (
        <span className="bowls-pulse font-mono text-[11px] uppercase" aria-hidden="true">
          <span style={{ display: "inline-block", animation: `bowls-pulse-name ${duration}s ease-in-out infinite` }}>{name}</span>
        </span>
      )}
    </div>
  );
}
