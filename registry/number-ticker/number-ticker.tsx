"use client";

import { useEffect, useRef, useState } from "react";

export type NumberTickerProps = {
  value: number;
  /** Decimal places to show. */
  decimals?: number;
  /** Text before the number, e.g. "$". */
  prefix?: string;
  /** Text after the number, e.g. "%". */
  suffix?: string;
  /** Seconds each digit takes to roll. */
  duration?: number;
  className?: string;
};

const DIGITS = "0123456789";
/** Separators and prefix/suffix share the digits' 1em box, so everything sits on one baseline. */
const GLYPH = { display: "inline-block", height: "1em", lineHeight: 1, whiteSpace: "pre" } as const;

/**
 * A number whose digits roll like an odometer whenever it changes.
 * Commas and decimals stay put; only the digits spin.
 */
export function NumberTicker({ value, decimals = 0, prefix = "", suffix = "", duration = 0.9, className }: NumberTickerProps) {
  const text = value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  const chars = Array.from(text);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <span className={className} style={{ display: "inline-flex", alignItems: "flex-start", lineHeight: 1, fontVariantNumeric: "tabular-nums" }} aria-label={`${prefix}${text}${suffix}`} role="text">
      {prefix && <span aria-hidden="true" style={GLYPH}>{prefix}</span>}
      {chars.map((ch, i) => {
        // key from the right, so the ones column stays the ones column as numbers grow
        const key = chars.length - i;
        return DIGITS.includes(ch) ? (
          <Digit key={key} d={Number(ch)} duration={duration} delay={(chars.length - i) * 0.04} animate={mounted} />
        ) : (
          <span key={key} aria-hidden="true" style={GLYPH}>
            {ch}
          </span>
        );
      })}
      {suffix && <span aria-hidden="true" style={GLYPH}>{suffix}</span>}
    </span>
  );
}

function Digit({ d, duration, delay, animate }: { d: number; duration: number; delay: number; animate: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  return (
    <span aria-hidden="true" style={{ display: "inline-block", height: "1em", lineHeight: 1, overflow: "hidden", position: "relative" }}>
      <span style={{ visibility: "hidden" }}>0</span>
      <span
        ref={ref}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          display: "flex",
          flexDirection: "column",
          transform: `translateY(-${(animate ? d : 0) * 10}%)`,
          transition: `transform ${duration}s cubic-bezier(.2,.9,.25,1.05) ${delay}s`,
        }}
      >
        {Array.from(DIGITS).map((n) => (
          <span key={n} style={{ height: "1em" }}>
            {n}
          </span>
        ))}
      </span>
    </span>
  );
}
