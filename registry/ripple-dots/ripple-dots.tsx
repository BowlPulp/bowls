"use client";

import { useEffect, useRef, type ReactNode } from "react";

export type RippleDotsProps = {
  /** Space between dots, in px. */
  gap?: number;
  /** Radius of a resting dot, in px. */
  dot?: number;
  /** Dot colour. Defaults to the text colour. */
  color?: string;
  /** Drop a ripple somewhere every few seconds on its own. */
  auto?: boolean;
  className?: string;
  children?: ReactNode;
};

type Ripple = { x: number; y: number; t: number; power: number };

/**
 * A grid of dots, like the surface of a still pond. Moving or clicking
 * drops pebbles in it, and rings of swelling dots spread out and fade.
 */
export function RippleDots({ gap = 22, dot = 1.6, color, auto = true, className, children }: RippleDotsProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = wrap.current!;
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ripples: Ripple[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let lastDrop = 0;
    let lastMove = { x: -999, y: -999 };

    const SPEED = 260; // px per second
    const LIFE = 2.6; // seconds

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      ({ width: w, height: h } = box.getBoundingClientRect());
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw(performance.now());
    };

    const draw = (now: number) => {
      const t = now / 1000;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color ?? getComputedStyle(box).color;
      for (let i = ripples.length - 1; i >= 0; i--) if (t - ripples[i].t > LIFE) ripples.splice(i, 1);
      const ox = (w % gap) / 2;
      const oy = (h % gap) / 2;
      for (let y = oy; y <= h; y += gap) {
        for (let x = ox; x <= w; x += gap) {
          let lift = 0;
          let dx = 0;
          let dy = 0;
          for (const r of ripples) {
            const age = t - r.t;
            const d = Math.hypot(x - r.x, y - r.y);
            const band = d - age * SPEED;
            if (band > 0 || band < -120) continue;
            // a wave packet riding just behind the ring's front
            const wave = Math.sin(band / 12) * Math.exp(band / 50) * (1 - age / LIFE) * r.power;
            lift += wave;
            if (d > 0) {
              dx += ((x - r.x) / d) * wave * 4;
              dy += ((y - r.y) / d) * wave * 4;
            }
          }
          const size = Math.max(0.4, dot * (1 + lift * 1.6));
          ctx.globalAlpha = Math.min(1, 0.35 + Math.abs(lift) * 0.9);
          ctx.beginPath();
          ctx.arc(x + dx, y + dy, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const drop = (x: number, y: number, power = 1) => ripples.push({ x, y, t: performance.now() / 1000, power });

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      if (auto && now - lastDrop > 1800) {
        lastDrop = now;
        drop(Math.random() * w, Math.random() * h, 0.8);
      }
      draw(now);
    };

    const onMove = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (Math.hypot(x - lastMove.x, y - lastMove.y) < 70) return;
      lastMove = { x, y };
      drop(x, y, 0.55);
      lastDrop = performance.now();
    };
    const onDown = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      drop(e.clientX - r.left, e.clientY - r.top, 1.4);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(box);
    if (!reduce) {
      raf = requestAnimationFrame(loop);
      box.addEventListener("pointermove", onMove);
      box.addEventListener("pointerdown", onDown);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      box.removeEventListener("pointermove", onMove);
      box.removeEventListener("pointerdown", onDown);
    };
  }, [gap, dot, color, auto]);

  return (
    <div ref={wrap} className={className} style={{ position: "relative", overflow: "hidden" }}>
      <canvas ref={canvas} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      {children && <div style={{ position: "relative", height: "100%" }}>{children}</div>}
    </div>
  );
}
