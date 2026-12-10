"use client";

import { useEffect, useRef, type ReactNode } from "react";

export type AsciiFieldProps = {
  /** Characters from empty to full. */
  ramp?: string;
  /** Width of one character cell, in px. Rows are twice as tall. */
  cell?: number;
  /** Character colour. Defaults to the text colour. */
  color?: string;
  /** How fast the field drifts. */
  speed?: number;
  /** Size of the swirls; bigger is calmer. */
  scale?: number;
  /** Radius of the bright lens that follows the pointer, in px. 0 turns it off. */
  lens?: number;
  className?: string;
  children?: ReactNode;
};

/** Cheap smooth noise from layered waves, between -1 and 1. */
function field(x: number, y: number, t: number) {
  return (
    (Math.sin(x * 1.7 + t) * Math.cos(y * 1.3 - t * 0.7) +
      Math.sin((x + y) * 0.9 + t * 1.3) * 0.6 +
      Math.sin(x * 0.45 - y * 2.1 + t * 0.4) * 0.5 +
      Math.cos(Math.hypot(x - 3, y - 2) * 1.1 - t * 0.9) * 0.5) /
    2.6
  );
}

/**
 * A slowly drifting field of characters, like weather drawn in a terminal.
 * The pointer carries a lens that lights up the text under it.
 */
export function AsciiField({
  ramp = " .·:-=+*#%@",
  cell = 9,
  color,
  speed = 1,
  scale = 1,
  lens = 120,
  className,
  children,
}: AsciiFieldProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = wrap.current!;
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rowH = cell * 2;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    let last = 0;
    const p = { x: -9999, y: -9999, k: 0, tk: 0 };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      ({ width: w, height: h } = box.getBoundingClientRect());
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw(12);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color ?? getComputedStyle(box).color;
      ctx.font = `${Math.round(cell * 1.55)}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.textBaseline = "top";
      const s = 0.055 / scale;
      const max = ramp.length - 1;
      for (let y = 0; y < h; y += rowH) {
        for (let x = 0; x < w; x += cell) {
          let v = (field(x * s, y * s * 1.1, t) + 1) / 2;
          if (lens && p.k > 0.01) {
            const d = Math.hypot(x - p.x, y - p.y);
            if (d < lens) v += (1 - d / lens) ** 2 * 0.9 * p.k;
          }
          const i = Math.max(0, Math.min(max, Math.floor(v * v * max * 1.15)));
          if (i === 0) continue;
          ctx.globalAlpha = 0.25 + (i / max) * 0.75;
          ctx.fillText(ramp[i], x, y);
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || now - last < 33) return; // ~30fps is plenty for text
      last = now;
      p.k += (p.tk - p.k) * 0.15;
      draw((now / 1000) * 0.6 * speed);
    };

    const move = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      p.x = e.clientX - r.left;
      p.y = e.clientY - r.top;
      p.tk = 1;
    };
    const leave = () => (p.tk = 0);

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
  }, [ramp, cell, color, speed, scale, lens]);

  return (
    <div ref={wrap} className={className} style={{ position: "relative", overflow: "hidden" }}>
      <canvas ref={canvas} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      {children && <div style={{ position: "relative", height: "100%" }}>{children}</div>}
    </div>
  );
}
