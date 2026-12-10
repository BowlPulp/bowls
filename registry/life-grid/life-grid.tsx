"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Pattern = [number, number][];

/** A few classic Game of Life patterns, as [x, y] cells. */
export const PATTERNS = {
  glider: [[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]],
  blinker: [[0, 0], [1, 0], [2, 0]],
  block: [[0, 0], [1, 0], [0, 1], [1, 1]],
  beehive: [[1, 0], [2, 0], [0, 1], [3, 1], [1, 2], [2, 2]],
  rPentomino: [[1, 0], [2, 0], [0, 1], [1, 1], [1, 2]],
  lwss: [[1, 0], [4, 0], [0, 1], [0, 2], [4, 2], [0, 3], [1, 3], [2, 3], [3, 3]],
  // Gosper glider gun: fires a glider every 30 generations, forever.
  gun: [
    [24, 0], [22, 1], [24, 1], [12, 2], [13, 2], [20, 2], [21, 2], [34, 2], [35, 2],
    [11, 3], [15, 3], [20, 3], [21, 3], [34, 3], [35, 3], [0, 4], [1, 4], [10, 4], [16, 4], [20, 4], [21, 4],
    [0, 5], [1, 5], [10, 5], [14, 5], [16, 5], [17, 5], [22, 5], [24, 5], [10, 6], [16, 6], [24, 6],
    [11, 7], [15, 7], [12, 8], [13, 8],
  ],
} satisfies Record<string, Pattern>;

export type LifeGridProps = {
  /** Size of one cell, in px. */
  cell?: number;
  /** Gap between cells, in px. */
  gap?: number;
  /** Colour of living cells. */
  color?: string;
  /** Generations per second. */
  speed?: number;
  /** Share of cells alive at the start when no `seed` is given, 0–1. */
  density?: number;
  /** Start from these patterns instead of random noise. */
  seed?: { pattern: Pattern; x: number; y: number }[];
  /** Paint living cells by moving or dragging the pointer. */
  draw?: boolean;
  /** Reseed when the grid nearly dies out. */
  revive?: boolean;
  className?: string;
  children?: ReactNode;
};

/**
 * Conway's Game of Life on a canvas. Every tick, a live cell with two or three
 * live neighbours survives, a dead cell with exactly three is born, the rest die.
 * The edges wrap around, so gliders fly off one side and come back on the other.
 */
export function LifeGrid({
  cell = 10,
  gap = 1,
  color = "#e8d3a8",
  speed = 12,
  density = 0.16,
  seed,
  draw = true,
  revive = true,
  className,
  children,
}: LifeGridProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current!;
    const box = wrap.current!;
    const ctx = el.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = cell + gap;
    let cols = 0;
    let rows = 0;
    let grid = new Uint8Array(0);
    let next = new Uint8Array(0);
    let raf = 0;
    let last = 0;
    let visible = true;

    const idx = (x: number, y: number) => ((y + rows) % rows) * cols + ((x + cols) % cols);

    const fill = () => {
      grid.fill(0);
      if (seed?.length) {
        for (const s of seed) for (const [x, y] of s.pattern) grid[idx(s.x + x, s.y + y)] = 1;
      } else {
        for (let i = 0; i < grid.length; i++) grid[i] = Math.random() < density ? 1 : 0;
      }
    };

    const render = () => {
      const dpr = window.devicePixelRatio || 1;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, el.width, el.height);
      ctx.fillStyle = color;
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < cols; x++) if (grid[y * cols + x]) ctx.fillRect(x * step, y * step, cell, cell);
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const { width, height } = box.getBoundingClientRect();
      const c = Math.max(1, Math.ceil(width / step));
      const r = Math.max(1, Math.ceil(height / step));
      el.width = Math.round(width * dpr);
      el.height = Math.round(height * dpr);
      if (c !== cols || r !== rows) {
        const old = grid;
        const oc = cols;
        const or = rows;
        cols = c;
        rows = r;
        grid = new Uint8Array(cols * rows);
        next = new Uint8Array(cols * rows);
        if (oc === 0) fill();
        else for (let y = 0; y < Math.min(r, or); y++) for (let x = 0; x < Math.min(c, oc); x++) grid[y * cols + x] = old[y * oc + x];
      }
      render();
    };

    const tick = () => {
      let alive = 0;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          let n = 0;
          for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (dx || dy) n += grid[idx(x + dx, y + dy)];
          const me = grid[y * cols + x];
          const v = n === 3 || (me && n === 2) ? 1 : 0;
          next[y * cols + x] = v;
          alive += v;
        }
      }
      [grid, next] = [next, grid];
      if (revive && alive < cols * rows * 0.01) fill();
    };

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || t - last < 1000 / speed) return;
      last = t;
      tick();
      render();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(box);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(box);
    if (reduce) {
      // Show a settled frame instead of animating.
      for (let i = 0; i < 40; i++) tick();
      render();
    } else raf = requestAnimationFrame(loop);

    // Painting with the pointer.
    const paint = (e: PointerEvent) => {
      // On touch screens only taps paint, so the page can still scroll.
      if (!draw || (e.type === "pointermove" && e.pointerType !== "mouse")) return;
      const r = el.getBoundingClientRect();
      const x = Math.floor((e.clientX - r.left) / step);
      const y = Math.floor((e.clientY - r.top) / step);
      if (x < 0 || y < 0 || x >= cols || y >= rows) return;
      // A little plus-shaped dab, so new cells survive long enough to matter.
      for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) if (Math.random() < 0.8) grid[idx(x + dx, y + dy)] = 1;
      render();
    };
    box.addEventListener("pointermove", paint);
    box.addEventListener("pointerdown", paint);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      box.removeEventListener("pointermove", paint);
      box.removeEventListener("pointerdown", paint);
    };
  }, [cell, gap, color, speed, density, seed, draw, revive]);

  return (
    <div ref={wrap} className={className} style={{ position: "relative", overflow: "hidden" }}>
      <canvas ref={canvas} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
      {children && <div style={{ position: "relative", height: "100%" }}>{children}</div>}
    </div>
  );
}
