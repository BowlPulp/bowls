import type { ReactNode } from "react";

export type AuroraTextProps = {
  children: ReactNode;
  colors?: string[];
  /** Seconds for the colour to drift across and back. */
  speed?: number;
  className?: string;
};

const DEFAULT_COLORS = ["#0a84ff", "#5e5ce6", "#bf5af2", "#ff375f", "#ff9f0a"];

/** Text filled with slowly drifting colour that eases back and forth. Still readable: it's just a fill. */
export function AuroraText({
  children,
  colors = DEFAULT_COLORS,
  speed = 9,
  className,
}: AuroraTextProps) {
  const stops = colors.join(", ");
  return (
    <span
      className={`inline-block bg-clip-text pb-[0.08em] text-transparent motion-reduce:[animation:none] ${className ?? ""}`}
      style={{
        backgroundImage: `linear-gradient(110deg, ${stops})`,
        backgroundSize: "260% 100%",
        // Drifts across and eases back, so it never jumps or loops visibly.
        animation: `bowls-aurora ${speed}s cubic-bezier(.45,0,.55,1) infinite alternate`,
      }}
    >
      <style
        href="bowls-aurora"
        precedence="default"
      >{`@keyframes bowls-aurora{from{background-position:0% 50%}to{background-position:100% 50%}}`}</style>
      {children}
    </span>
  );
}
