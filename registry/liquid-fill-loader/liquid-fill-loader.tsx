"use client";

import { useId } from "react";

export type LiquidFillLoaderProps = {
  /** The word that fills up, e.g. your brand name. */
  text?: string;
  /** 0–100. Leave it out to fill and empty on a loop. */
  progress?: number;
  /** Colour of the liquid. */
  color?: string;
  /** Font size of the word, in px. */
  size?: number;
  className?: string;
};

/**
 * Your brand name drawn in outline, filling up with liquid. The surface ripples
 * as it rises. Pass `progress` for real loading, or leave it out to loop.
 */
export function LiquidFillLoader({
  text = "bowls",
  progress,
  color = "#0071e3",
  size = 72,
  className,
}: LiquidFillLoaderProps) {
  const id = useId().replace(/:/g, "");
  const w = Math.ceil(text.length * size * 0.62);
  const h = Math.ceil(size * 1.15);
  const looping = progress === undefined;
  const level = looping
    ? 0
    : h - (Math.max(0, Math.min(100, progress)) / 100) * h;
  // one wave tile, twice as wide as the word so it can slide sideways forever
  const wave = (amp: number) => {
    let d = `M0 ${amp}`;
    const step = size * 0.9;
    for (let x = 0; x < w * 2 + step; x += step)
      d += ` q${step / 4} ${-amp} ${step / 2} 0 t${step / 2} 0`;
    return `${d} V${h * 2} H0 Z`;
  };

  return (
    <div
      role="status"
      aria-label={
        looping
          ? `Loading ${text}`
          : `Loading ${text}, ${Math.round(progress)}%`
      }
      className={className}
    >
      <style href="bowls-liquid-fill" precedence="default">{`
        @keyframes bowls-liquid-slide { to { transform: translateX(-${size * 0.9}px) } }
        @keyframes bowls-liquid-rise { 0% { transform: translateY(${h}px) } 45%, 60% { transform: translateY(-4px) } 100% { transform: translateY(${h}px) } }
        @media (prefers-reduced-motion: reduce) { .bowls-liquid * { animation: none !important } }
      `}</style>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        width={w}
        height={h}
        className="bowls-liquid"
        aria-hidden="true"
        overflow="visible"
      >
        <defs>
          <clipPath id={`${id}-t`}>
            <text
              x="50%"
              y="80%"
              textAnchor="middle"
              fontSize={size}
              fontWeight={800}
              fontFamily="inherit"
              letterSpacing={-size * 0.03}
            >
              {text}
            </text>
          </clipPath>
        </defs>
        <text
          x="50%"
          y="80%"
          textAnchor="middle"
          fontSize={size}
          fontWeight={800}
          fontFamily="inherit"
          letterSpacing={-size * 0.03}
          fill="none"
          stroke="currentColor"
          strokeOpacity=".35"
          strokeWidth={1.2}
        >
          {text}
        </text>
        <g clipPath={`url(#${id}-t)`}>
          <g
            style={
              looping
                ? {
                    animation: `bowls-liquid-rise 4.5s cubic-bezier(.45,.05,.4,1) infinite`,
                  }
                : {
                    transform: `translateY(${level}px)`,
                    transition: "transform .5s cubic-bezier(.3,.7,.3,1)",
                  }
            }
          >
            <path
              d={wave(size * 0.06)}
              fill={color}
              opacity={0.45}
              style={{
                animation: "bowls-liquid-slide 1.9s linear infinite reverse",
              }}
            />
            <path
              d={wave(size * 0.08)}
              fill={color}
              style={{ animation: "bowls-liquid-slide 1.2s linear infinite" }}
              transform={`translate(0 ${size * 0.04})`}
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
