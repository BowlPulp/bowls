"use client";

import { useEffect, useRef, type ReactNode } from "react";

export type PixelTrailProps = {
  /** Size of one pixel, in px. */
  pixel?: number;
  /** Colours the trail cycles through. */
  colors?: string[];
  /** Seconds a pixel takes to fade. */
  fade?: number;
  /** Show the faint grid the pixels snap to. */
  grid?: boolean;
  className?: string;
  children?: ReactNode;
};

/**
 * The cursor paints chunky pixels onto a hidden grid as it moves, cycling
 * through your colours, and each one fades away like a retro screen.
 * On its own, a little sprite wanders around and does the painting.
 */
export function PixelTrail({
  pixel = 22,
  colors = ["#ff5c39", "#ffd166", "#06d6a0", "#3a86ff", "#9b5de5"],
  fade = 1.1,
  grid = true,
  className,
  children,
}: PixelTrailProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = wrap.current!;
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lit = new Map<string, { t: number; c: string }>();
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let colorI = 0;
    let lastPointer = 0;
    let prev: { x: number; y: number } | null = null;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      ({ width: w, height: h } = box.getBoundingClientRect());
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) {
        // a still diagonal stripe of colour instead of motion
        for (let i = 0; i < 24; i++) lit.set(`${i},${Math.round(i * 0.45 + 2)}`, { t: performance.now() + 1e9, c: colors[i % colors.length] });
        draw(performance.now());
      }
    };

    const paint = (x: number, y: number) => {
      // fill every cell between the last point and this one, so fast moves leave no gaps
      const from = prev ?? { x, y };
      const steps = Math.max(1, Math.ceil(Math.hypot(x - from.x, y - from.y) / (pixel * 0.5)));
      for (let s = 1; s <= steps; s++) {
        const px = from.x + ((x - from.x) * s) / steps;
        const py = from.y + ((y - from.y) * s) / steps;
        const key = `${Math.floor(px / pixel)},${Math.floor(py / pixel)}`;
        if (!lit.has(key) || performance.now() - lit.get(key)!.t > fade * 300) {
          lit.set(key, { t: performance.now(), c: colors[colorI++ % colors.length] });
        }
      }
      prev = { x, y };
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      if (grid) {
        ctx.strokeStyle = "rgba(128,128,128,.12)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = pixel; x < w; x += pixel) {
          ctx.moveTo(x + 0.5, 0);
          ctx.lineTo(x + 0.5, h);
        }
        for (let y = pixel; y < h; y += pixel) {
          ctx.moveTo(0, y + 0.5);
          ctx.lineTo(w, y + 0.5);
        }
        ctx.stroke();
      }
      for (const [key, v] of lit) {
        const age = (now - v.t) / 1000 / fade;
        if (age >= 1) {
          lit.delete(key);
          continue;
        }
        const [cx, cy] = key.split(",").map(Number);
        const k = Math.max(0, 1 - age);
        const inset = (1 - k) * pixel * 0.35;
        ctx.globalAlpha = k;
        ctx.fillStyle = v.c;
        ctx.fillRect(cx * pixel + inset, cy * pixel + inset, pixel - inset * 2, pixel - inset * 2);
      }
      ctx.globalAlpha = 1;
    };

    let t = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      // the wandering sprite, when nobody's moving the pointer
      if (now - lastPointer > 1800) {
        t += 0.016;
        paint(w / 2 + Math.sin(t * 1.3) * w * 0.38 + Math.sin(t * 3.1) * 30, h / 2 + Math.cos(t * 0.9) * h * 0.32);
      }
      draw(now);
    };

    const move = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      if (performance.now() - lastPointer > 1800) prev = null;
      lastPointer = performance.now();
      paint(e.clientX - r.left, e.clientY - r.top);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(box);
    if (!reduce) {
      raf = requestAnimationFrame(loop);
      box.addEventListener("pointermove", move);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      box.removeEventListener("pointermove", move);
    };
  }, [pixel, colors, fade, grid]);

  return (
    <div ref={wrap} className={className} style={{ position: "relative", overflow: "hidden" }}>
      <canvas ref={canvas} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      {children && <div style={{ position: "relative", height: "100%" }}>{children}</div>}
    </div>
  );
}
