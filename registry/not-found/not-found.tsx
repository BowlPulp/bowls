"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import type { ReactNode } from "react";

export type NotFoundProps = {
  /** The status code. The middle "0" (if any) becomes the orbit. */
  code?: string;
  title?: string;
  description?: string;
  /** Buttons, a search field, links: anything that gets people back on track. */
  children?: ReactNode;
  className?: string;
};

/**
 * A calm 404: oversized digits that lean gently towards the pointer, with the
 * zero drawn as a ring and a small moon orbiting it. Follows light and dark mode.
 */
export function NotFound({
  code = "404",
  title = "This page drifted off",
  description = "The link may be broken, or the page may have moved.",
  children,
  className,
}: NotFoundProps) {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rx = useSpring(useTransform(py, [-1, 1], [8, -8]), {
    stiffness: 120,
    damping: 18,
  });
  const ry = useSpring(useTransform(px, [-1, 1], [-10, 10]), {
    stiffness: 120,
    damping: 18,
  });

  // The moon travels a tilted ellipse around the whole number. On the far half
  // of the loop it sits behind the digits (and a little smaller), so it reads as 3D.
  const angle = useMotionValue(Math.PI * 0.15);
  const still = useReducedMotion();
  useAnimationFrame((_, dt) => {
    if (!still) angle.set(angle.get() + (dt / 1000) * ((Math.PI * 2) / 6));
  });
  const ox = useTransform(angle, (a) => `${Math.cos(a) * 1.45}em`);
  const oy = useTransform(angle, (a) => `${Math.sin(a) * 0.34 - 0.06}em`);
  const oz = useTransform(angle, (a) => (Math.sin(a) < 0 ? 0 : 20));
  const os = useTransform(angle, (a) => 0.8 + Math.sin(a) * 0.2);

  const chars = code.split("");
  const mid = Math.floor(chars.length / 2);

  return (
    <section
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        px.set(((e.clientX - r.left) / r.width) * 2 - 1);
        py.set(((e.clientY - r.top) / r.height) * 2 - 1);
      }}
      onPointerLeave={() => {
        px.set(0);
        py.set(0);
      }}
      className={`@container flex flex-col items-center justify-center px-6 text-center text-[#1d1d1f] dark:text-[#f5f5f7] ${className ?? ""}`}
    >
      <motion.div
        aria-hidden="true"
        style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
        className="relative flex items-center text-[clamp(72px,15cqw,160px)] leading-none font-extrabold tracking-[-0.045em] [font-variation-settings:'opsz'_96]"
      >
        {chars.map((c, i) =>
          c === "0" && i === mid ? (
            // A chunky ring, as thick as the digits' strokes.
            <span
              key={i}
              className="relative z-10 mx-[0.05em] inline-block h-[0.74em] w-[0.6em] rounded-full border-[0.15em] border-current"
            />
          ) : (
            <span key={i} className="relative z-10">
              {c}
            </span>
          ),
        )}
        <motion.span
          className="absolute top-1/2 left-1/2 -mt-[0.06em] -ml-[0.06em] size-[0.12em] rounded-full bg-[#0071e3]"
          style={{ x: ox, y: oy, zIndex: oz, scale: os }}
        />
      </motion.div>
      <span className="sr-only">Error {code}</span>
      <h2 className="mt-[clamp(16px,2.4cqw,24px)] text-[clamp(16px,2.2cqw,20px)] font-semibold tracking-[-0.02em]">
        {title}
      </h2>
      <p className="mt-1.5 max-w-[40ch] text-[clamp(13px,1.4cqw,14px)] leading-relaxed text-[#5e5e63] dark:text-[#98989d]">
        {description}
      </p>
      {children && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          {children}
        </div>
      )}
    </section>
  );
}
