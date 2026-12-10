"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

export type BorderBeamButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  /** Colours of the beam, from tail to head. */
  colors?: [string, string];
  /** Seconds per lap. */
  speed?: number;
  /** Background of the button face. */
  face?: string;
};

/**
 * A dark button with a comet of light running laps around its border.
 * The beam speeds up and the face lifts on hover.
 */
export function BorderBeamButton({
  children,
  colors = ["#0071e3", "#22d3ee"],
  speed = 3,
  face = "#0b0b12",
  className,
  style,
  ...rest
}: BorderBeamButtonProps) {
  return (
    <button
      type="button"
      {...rest}
      className={`group bowls-beam relative isolate rounded-full p-[1.5px] transition-transform hover:-translate-y-0.5 active:translate-y-0 ${className ?? ""}`}
      style={{
        ...style,
        ["--beam-speed" as string]: `${speed}s`,
        ["--beam-a" as string]: colors[0],
        ["--beam-b" as string]: colors[1],
      }}
    >
      <style href="bowls-border-beam" precedence="default">{`
        @property --beam-angle { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
        @keyframes bowls-beam-spin { to { --beam-angle: 360deg } }
        .bowls-beam::before {
          content: ""; position: absolute; inset: 0; border-radius: inherit; z-index: -1;
          background: conic-gradient(from var(--beam-angle), transparent 0 62%, var(--beam-a) 80%, var(--beam-b) 92%, transparent 100%);
          animation: bowls-beam-spin var(--beam-speed) linear infinite;
        }
        .bowls-beam:hover::before { animation-duration: calc(var(--beam-speed) / 2.5) }
        .bowls-beam::after {
          content: ""; position: absolute; inset: -6px; border-radius: inherit; z-index: -2; opacity: .5; filter: blur(14px);
          background: conic-gradient(from var(--beam-angle), transparent 0 70%, var(--beam-b) 92%, transparent 100%);
          animation: bowls-beam-spin var(--beam-speed) linear infinite;
        }
        @media (prefers-reduced-motion: reduce) { .bowls-beam::before, .bowls-beam::after { animation: none } }
      `}</style>
      <span
        className="relative flex items-center gap-2 rounded-full px-6 py-3 text-[15px] font-semibold text-white"
        style={{ background: face }}
      >
        {children}
      </span>
    </button>
  );
}
