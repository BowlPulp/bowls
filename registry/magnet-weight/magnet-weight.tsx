"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";

export type MagnetWeightProps = {
  text: string;
  /** Weight far from the pointer. Needs a variable font to animate smoothly. */
  minWeight?: number;
  /** Weight right under the pointer. */
  maxWeight?: number;
  /** How far the effect reaches, in px. */
  radius?: number;
  /** Extra scale under the pointer. */
  lift?: number;
  /** Colour letters turn as the cursor gets close. */
  activeColor?: string;
  className?: string;
};

function Letter({
  char,
  pointer,
  minWeight,
  maxWeight,
  radius,
  lift,
  activeColor,
}: { char: string; pointer: MotionValue<number> } & Required<
  Pick<
    MagnetWeightProps,
    "minWeight" | "maxWeight" | "radius" | "lift" | "activeColor"
  >
>) {
  const ref = useRef<HTMLSpanElement>(null);
  const distance = useTransform(pointer, (x) => {
    const el = ref.current;
    if (!el || x < -9000) return radius;
    const r = el.getBoundingClientRect();
    return Math.min(Math.abs(x - (r.left + r.width / 2)), radius);
  });
  const near = useSpring(useTransform(distance, [0, radius], [1, 0]), {
    stiffness: 260,
    damping: 24,
  });
  const weight = useTransform(near, [0, 1], [minWeight, maxWeight]);
  const scale = useTransform(near, [0, 1], [1, 1 + lift]);
  const variation = useTransform(weight, (w) => `"wght" ${Math.round(w)}`);
  const color = useTransform(
    near,
    (n) =>
      `color-mix(in srgb, ${activeColor} ${Math.round(n * 100)}%, currentColor)`,
  );
  return (
    <motion.span
      ref={ref}
      aria-hidden
      className="inline-block origin-bottom whitespace-pre"
      style={{
        fontWeight: weight,
        fontVariationSettings: variation,
        scaleY: scale,
        color,
      }}
    >
      {char}
    </motion.span>
  );
}

/** Letters grouped into words, so a word never breaks across lines. Spaces get a group of their own. */
function words(text: string) {
  const groups: { c: string; i: number }[][] = [];
  Array.from(text).forEach((c, i) => {
    const last = groups[groups.length - 1];
    if (!last || c === " " || last[0].c === " ") groups.push([{ c, i }]);
    else last.push({ c, i });
  });
  return groups;
}

/**
 * Letters swell and thicken as the pointer passes over them, like a magnet
 * pulling on the type. Best with a variable font; on touch it does nothing.
 */
export function MagnetWeight({
  text,
  minWeight = 300,
  maxWeight = 800,
  radius = 110,
  lift = 0.12,
  activeColor = "#0071e3",
  className,
}: MagnetWeightProps) {
  const pointer = useMotionValue(-10000);
  const reduce = useReducedMotion();
  return (
    <span
      aria-label={text}
      className={`inline-block cursor-default select-none ${className ?? ""}`}
      onPointerMove={(e) =>
        !reduce && e.pointerType === "mouse" && pointer.set(e.clientX)
      }
      onPointerLeave={() => pointer.set(-10000)}
    >
      {words(text).map((word, w) => (
        <span key={w} className="inline-block whitespace-nowrap">
          {word.map(({ c, i }) => (
            <Letter
              key={i}
              char={c}
              pointer={pointer}
              minWeight={minWeight}
              maxWeight={maxWeight}
              radius={radius}
              lift={lift}
              activeColor={activeColor}
            />
          ))}
        </span>
      ))}
    </span>
  );
}
