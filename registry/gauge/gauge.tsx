"use client";

import { motion, useInView, useMotionValueEvent, useSpring, useTransform } from "motion/react";
import { useEffect, useRef } from "react";

export type GaugeZone = { to: number; color: string };

export type GaugeProps = {
  value: number;
  min?: number;
  max?: number;
  /** Coloured bands along the dial, each up to a value. */
  zones?: GaugeZone[];
  label?: string;
  format?: (n: number) => string;
  /** Width, in px. */
  size?: number;
  className?: string;
};

/**
 * A semicircle dial with a needle on a spring: it swings past the value and
 * settles, like a real instrument. Coloured zones show what's good and what isn't.
 */
export function Gauge({
  value,
  min = 0,
  max = 100,
  zones = [
    { to: 40, color: "#22c55e" },
    { to: 75, color: "#eab308" },
    { to: 100, color: "#ef4444" },
  ],
  label,
  format = (n) => String(Math.round(n)),
  size = 240,
  className,
}: GaugeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });
  const spring = useSpring(min, { stiffness: 90, damping: 9 });
  useEffect(() => {
    if (seen) spring.set(Math.max(min, Math.min(max, value)));
  }, [seen, value, min, max, spring]);
  const angle = useTransform(spring, [min, max], [-90, 90]);
  const shown = useTransform(spring, (v) => format(v));
  // Rotate the needle with an SVG transform around the dial's centre (100, 100).
  // (CSS transform-origin on SVG groups varies between browsers, so we don't rely on it.)
  const needle = useRef<SVGGElement>(null);
  useMotionValueEvent(angle, "change", (a) => needle.current?.setAttribute("transform", `rotate(${a} 100 100)`));

  const R = 80;
  const C = 100;
  const point = (v: number, r = R) => {
    const a = Math.PI * (1 - (v - min) / (max - min));
    return [C + r * Math.cos(a), C - r * Math.sin(a)];
  };
  let from = min;
  const arcs = zones.map((z) => {
    const [x1, y1] = point(from);
    const [x2, y2] = point(z.to);
    from = z.to;
    return { d: `M${x1} ${y1} A${R} ${R} 0 0 1 ${x2} ${y2}`, color: z.color };
  });
  const ticks = Array.from({ length: 11 }, (_, i) => min + ((max - min) * i) / 10);

  return (
    <div ref={ref} className={`relative inline-block ${className ?? ""}`} style={{ width: size }} role="meter" aria-valuemin={min} aria-valuemax={max} aria-valuenow={value} aria-label={label}>
      <svg viewBox="0 0 200 118" className="w-full overflow-visible">
        {arcs.map((a, i) => (
          <path key={i} d={a.d} fill="none" stroke={a.color} strokeWidth={14} strokeLinecap="butt" opacity={0.9} />
        ))}
        {ticks.map((t, i) => {
          const [x1, y1] = point(t, R - 12);
          const [x2, y2] = point(t, R - (i % 5 === 0 ? 22 : 17));
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeOpacity={0.35} strokeWidth={i % 5 === 0 ? 2 : 1} />;
        })}
        <g ref={needle} transform="rotate(-90 100 100)">
          <path d="M100 100 L97 98 L100 30 L103 98 Z" fill="currentColor" />
        </g>
        <circle cx={100} cy={100} r={8} fill="currentColor" />
        <circle cx={100} cy={100} r={3} fill="white" />
      </svg>
      <div className="-mt-1 text-center">
        <motion.p className="text-[28px] leading-none font-bold tracking-[-0.03em] tabular-nums">{shown}</motion.p>
        {label && <p className="mt-1 text-xs font-medium opacity-60">{label}</p>}
      </div>
    </div>
  );
}
