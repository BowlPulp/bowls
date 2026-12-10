"use client";

import { motion } from "motion/react";
import { useRef, useState } from "react";

export type RangeSliderProps = {
  min: number;
  max: number;
  step?: number;
  value: [number, number];
  onChange: (value: [number, number]) => void;
  /** Formats the bubbles and screen-reader text. */
  format?: (n: number) => string;
  /** Optional bar heights (any numbers) drawn as a histogram behind the track. */
  histogram?: number[];
  /** Colour of the selected range. */
  color?: string;
  label?: string;
  className?: string;
};

/**
 * A two-thumb range slider, like a price filter. Bubbles float above the
 * thumbs while you drag, and an optional histogram lights up inside the range.
 * Each thumb is a real slider for the keyboard.
 */
export function RangeSlider({
  min,
  max,
  step = 1,
  value,
  onChange,
  format = (n) => String(n),
  histogram,
  color = "#0071e3",
  label = "Range",
  className,
}: RangeSliderProps) {
  const track = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState<0 | 1 | null>(null);
  const pct = (v: number) => ((v - min) / (max - min)) * 100;
  const snap = (v: number) =>
    Math.min(max, Math.max(min, Math.round((v - min) / step) * step + min));

  const fromPointer = (clientX: number) => {
    const r = track.current!.getBoundingClientRect();
    return snap(min + ((clientX - r.left) / r.width) * (max - min));
  };
  const set = (i: 0 | 1, v: number) => {
    const next: [number, number] = [...value];
    next[i] =
      i === 0 ? Math.min(v, value[1] - step) : Math.max(v, value[0] + step);
    onChange(next);
  };

  return (
    <div className={`select-none ${className ?? ""}`}>
      {histogram && (
        <div aria-hidden="true" className="flex h-14 items-end gap-[2px] px-2">
          {histogram.map((h, i) => {
            const at = min + ((i + 0.5) / histogram.length) * (max - min);
            const inside = at >= value[0] && at <= value[1];
            return (
              <motion.span
                key={i}
                className="flex-1 rounded-t-[3px]"
                style={{
                  height: `${(h / Math.max(...histogram)) * 100}%`,
                  background: inside ? color : "rgba(128,128,128,.22)",
                  transition: "background-color .15s",
                }}
                animate={{ opacity: inside ? 0.85 : 1 }}
                transition={{ duration: 0.15 }}
              />
            );
          })}
        </div>
      )}
      <div
        ref={track}
        className="relative mx-2 h-8 touch-none"
        onPointerDown={(e) => {
          const v = fromPointer(e.clientX);
          const i: 0 | 1 =
            Math.abs(v - value[0]) <= Math.abs(v - value[1]) ? 0 : 1;
          setDrag(i);
          set(i, v);
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) =>
          drag !== null && set(drag, fromPointer(e.clientX))
        }
        onPointerUp={() => setDrag(null)}
      >
        <span className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-current/12" />
        <span
          className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full"
          style={{
            left: `${pct(value[0])}%`,
            right: `${100 - pct(value[1])}%`,
            background: color,
          }}
        />
        {([0, 1] as const).map((i) => (
          <span
            key={i}
            role="slider"
            tabIndex={0}
            aria-label={`${label} ${i === 0 ? "minimum" : "maximum"}`}
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuenow={value[i]}
            aria-valuetext={format(value[i])}
            onKeyDown={(e) => {
              const d = {
                ArrowRight: step,
                ArrowUp: step,
                ArrowLeft: -step,
                ArrowDown: -step,
                PageUp: step * 10,
                PageDown: -step * 10,
              }[e.key];
              if (d === undefined) return;
              e.preventDefault();
              set(i, snap(value[i] + d));
            }}
            onFocus={() => setDrag((d) => d)}
            className="group absolute top-1/2 size-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-[2.5px] bg-white shadow-[0_2px_8px_rgba(0,0,0,.2)] outline-none focus-visible:ring-4 focus-visible:ring-current/20"
            style={{
              left: `${pct(value[i])}%`,
              borderColor: color,
              zIndex: drag === i ? 2 : 1,
            }}
          >
            <motion.span
              className="pointer-events-none absolute bottom-full left-1/2 mb-2 rounded-lg px-2 py-1 font-mono text-[11px] font-semibold whitespace-nowrap text-white"
              style={{ background: color, x: "-50%" }}
              initial={false}
              animate={{
                opacity: drag === i ? 1 : 0.0,
                y: drag === i ? 0 : 6,
                scale: drag === i ? 1 : 0.8,
              }}
            >
              {format(value[i])}
            </motion.span>
          </span>
        ))}
      </div>
      <div className="mx-2 mt-1 flex justify-between font-mono text-xs">
        <span>{format(value[0])}</span>
        <span className="opacity-40">—</span>
        <span>{format(value[1])}</span>
      </div>
    </div>
  );
}
