"use client";

import { useEffect, useRef, type ReactNode } from "react";

export type WarpStarsProps = {
  /** Number of stars. */
  count?: number;
  /** Cruising speed. */
  speed?: number;
  /** Speed while the pointer is held down (or hovering, with `warpOnHover`). */
  warp?: number;
  /** Jump to warp when the pointer is over it, not only when pressed. */
  warpOnHover?: boolean;
  /** Star colours, picked at random. */
  colors?: string[];
  className?: string;
  children?: ReactNode;
};

type Star = { x: number; y: number; z: number; pz: number; c: string };

/**
 * A starfield flying towards you. Press and hold to jump to warp speed:
 * the stars stretch into streaks, then settle back when you let go.
 */
export function WarpStars({
  count = 420,
  speed = 0.6,
  warp = 14,
  warpOnHover = false,
  colors = ["#ffffff", "#ffffff", "#bcd7ff", "#ffd9a8", "#d7c4ff"],
  className,
  children,
}: WarpStarsProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = wrap.current!;
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let target = speed;
    let v = speed;
    const DEPTH = 1000;

    const spawn = (s: Partial<Star> = {}): Star => {
      const z = s.z ?? Math.random() * DEPTH;
      return {
        x: (Math.random() - 0.5) * 2000,
        y: (Math.random() - 0.5) * 2000,
        z,
        pz: z,
        c: colors[Math.floor(Math.random() * colors.length)],
      };
    };
    const stars = Array.from({ length: count }, () => spawn());

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      ({ width: w, height: h } = box.getBoundingClientRect());
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) frame(0);
    };

    const frame = (step: number) => {
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const f = Math.max(w, h) * 0.5;
      ctx.lineCap = "round";
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.pz = s.z;
        s.z -= step;
        if (s.z < 1) {
          stars[i] = spawn({ z: DEPTH });
          continue;
        }
        const x = cx + (s.x / s.z) * f;
        const y = cy + (s.y / s.z) * f;
        if (x < -50 || x > w + 50 || y < -50 || y > h + 50) {
          stars[i] = spawn({ z: DEPTH });
          continue;
        }
        // the streak runs back to where the star was a moment ago
        const back = Math.min(s.pz + step * 2.5, DEPTH);
        const px = cx + (s.x / back) * f;
        const py = cy + (s.y / back) * f;
        const near = 1 - s.z / DEPTH;
        ctx.strokeStyle = s.c;
        ctx.globalAlpha = Math.min(1, near * 1.4);
        ctx.lineWidth = 0.4 + near * 2.2;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    let last = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(50, now - last) / 16.7;
      last = now;
      if (!visible) return;
      v += (target - v) * 0.06 * dt;
      frame(v * 4 * dt);
    };

    const down = () => (target = warp);
    const up = () => (target = speed);
    const enter = () => warpOnHover && (target = warp);
    const leave = () => (target = speed);

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(box);
    if (!reduce) {
      raf = requestAnimationFrame(loop);
      box.addEventListener("pointerdown", down);
      window.addEventListener("pointerup", up);
      box.addEventListener("pointerenter", enter);
      box.addEventListener("pointerleave", leave);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      box.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      box.removeEventListener("pointerenter", enter);
      box.removeEventListener("pointerleave", leave);
    };
  }, [count, speed, warp, warpOnHover, colors]);

  return (
    <div ref={wrap} className={className} style={{ position: "relative", overflow: "hidden", userSelect: "none" }}>
      <canvas ref={canvas} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      {children && <div style={{ position: "relative", height: "100%" }}>{children}</div>}
    </div>
  );
}
