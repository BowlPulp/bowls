"use client";

import { useEffect, useRef, type ReactNode } from "react";

export type SilkWavesProps = {
  /** Number of threads. */
  lines?: number;
  /** Colours the threads blend across, top to bottom. */
  colors?: string[];
  /** How fast the silk drifts. */
  speed?: number;
  /** How tall the waves get, as a share of the height. */
  amplitude?: number;
  /** How strongly the threads bend away from the cursor. */
  bend?: number;
  className?: string;
  children?: ReactNode;
};

const hex = (c: string) => {
  const n = parseInt(c.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

/**
 * Dozens of fine threads rippling across the screen like a sheet of silk in
 * a breeze, shading from one colour to the next. Run the cursor through
 * them and they part around it.
 */
export function SilkWaves({
  lines = 42,
  colors = ["#7c3aed", "#ec4899", "#f59e0b"],
  speed = 1,
  amplitude = 0.16,
  bend = 1,
  className,
  children,
}: SilkWavesProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = wrap.current!;
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rgb = colors.map(hex);
    const pointer = { x: -9999, y: -9999, k: 0, tk: 0 };
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;

    const mix = (f: number) => {
      const p = f * (rgb.length - 1);
      const i = Math.min(rgb.length - 2, Math.floor(p));
      const t = p - i;
      const [a, b] = [rgb[i], rgb[i + 1]];
      return `rgb(${a.map((v, j) => Math.round(v + (b[j] - v) * t)).join(",")})`;
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      ({ width: w, height: h } = box.getBoundingClientRect());
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw(4);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1.1;
      const A = h * amplitude;
      const R = Math.min(w, h) * 0.28;
      for (let i = 0; i < lines; i++) {
        const f = i / (lines - 1);
        const base = h * (0.2 + f * 0.6);
        ctx.strokeStyle = mix(f);
        ctx.globalAlpha = 0.35 + 0.55 * Math.sin(f * Math.PI);
        ctx.beginPath();
        for (let x = -10; x <= w + 10; x += 8) {
          const u = x / w;
          // two travelling waves plus a slow swell that differs per thread, so it reads as fabric
          let y =
            base +
            Math.sin(u * 5.2 + t * 0.9 + f * 2.4) * A * 0.55 +
            Math.sin(u * 2.1 - t * 0.6 + f * 4.1) * A * 0.45 +
            Math.sin(t * 0.35 + f * 6) * A * 0.25;
          if (pointer.k > 0.01) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const d = Math.hypot(dx, dy);
            if (d < R) y += (dy >= 0 ? 1 : -1) * (1 - d / R) ** 2 * R * 0.45 * bend * pointer.k;
          }
          if (x === -10) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      pointer.k += (pointer.tk - pointer.k) * 0.08;
      draw((now / 1000) * speed);
    };

    const move = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.tk = 1;
    };
    const leave = () => (pointer.tk = 0);

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(box);
    if (!reduce) {
      raf = requestAnimationFrame(loop);
      box.addEventListener("pointermove", move);
      box.addEventListener("pointerleave", leave);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerleave", leave);
    };
  }, [lines, colors, speed, amplitude, bend]);

  return (
    <div ref={wrap} className={className} style={{ position: "relative", overflow: "hidden" }}>
      <canvas ref={canvas} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      {children && <div style={{ position: "relative", height: "100%" }}>{children}</div>}
    </div>
  );
}
