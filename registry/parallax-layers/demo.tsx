"use client";

import { useRef } from "react";
import { ParallaxLayers } from "./parallax-layers";

const hill = (d: string, fill: string, h = "h-[62%]") => (
  <span className={`absolute inset-x-0 bottom-0 ${h}`}>
    <svg
      viewBox="0 0 600 300"
      preserveAspectRatio="none"
      className="absolute inset-0 h-full w-full"
    >
      <path d={d} fill={fill} />
    </svg>
    {/* runs on below the scene, so no gap shows when the layer drifts up */}
    <span
      className="absolute inset-x-0 top-[calc(100%-1px)] h-[320px]"
      style={{ background: fill }}
    />
  </span>
);

// A handful of fixed stars, so the scene renders the same every time.
const STARS = [
  [8, 10, 1.5],
  [18, 24, 1],
  [27, 8, 2],
  [36, 18, 1],
  [44, 6, 1.5],
  [55, 15, 1],
  [63, 5, 2],
  [71, 20, 1],
  [79, 9, 1.5],
  [88, 16, 1],
  [94, 6, 1],
  [12, 34, 1],
  [50, 30, 1],
  [84, 30, 1.5],
  [31, 32, 1],
];

export default function Demo() {
  const box = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={box}
      className="relative h-full w-full overflow-y-auto overscroll-contain bg-[#1a1238] [scrollbar-width:none]"
    >
      <div className="flex h-[38%] items-end justify-center pb-5 font-mono text-[11px] tracking-[.08em] text-white/55 uppercase">
        scroll down in here ↓
      </div>
      <ParallaxLayers
        container={box}
        height={520}
        distance={220}
        className="bg-[linear-gradient(180deg,#1a1238_0%,#4b2e8f_32%,#c0569a_58%,#ff8a5c_78%,#ffc58a_100%)]"
        layers={[
          {
            speed: 0.02,
            content: STARS.map(([x, y, s], i) => (
              <span
                key={i}
                className="absolute rounded-full bg-white"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  width: s * 2,
                  height: s * 2,
                  opacity: 0.35 + (i % 3) * 0.2,
                }}
              />
            )),
          },
          {
            speed: 0.1,
            content: (
              <span className="absolute top-[46%] left-1/2 size-36 -translate-x-1/2 rounded-full bg-[#ffd27a] shadow-[0_0_80px_20px_#ffd27a] opacity-95" />
            ),
          },
          {
            speed: 0.18,
            content: (
              <span className="absolute inset-x-0 top-[36%] text-center">
                <span className="block text-[clamp(34px,6vw,56px)] leading-none font-bold tracking-[-0.05em] text-white drop-shadow-[0_6px_24px_rgba(26,18,56,.45)]">
                  Depth, no 3D.
                </span>
                <span className="mt-2 block font-mono text-[11px] tracking-[.08em] text-white/70 uppercase">
                  five layers · five speeds
                </span>
              </span>
            ),
          },
          {
            speed: 0.3,
            content: hill(
              "M0 300 L0 165 L60 120 L130 150 L210 80 L300 140 L370 100 L450 150 L520 95 L600 135 L600 300Z",
              "#a35cb8",
              "h-[58%]",
            ),
          },
          {
            speed: 0.55,
            content: hill(
              "M0 300 L0 205 Q90 150 190 195 T380 180 T600 170 L600 300Z",
              "#6a3aa6",
              "h-[50%]",
            ),
          },
          {
            speed: 0.85,
            content: hill(
              "M0 300 L0 240 Q140 190 290 230 T600 215 L600 300Z",
              "#33206e",
              "h-[42%]",
            ),
          },
          {
            speed: 1.1,
            content: hill(
              "M0 300 L0 268 Q160 238 320 262 T600 255 L600 300Z",
              "#140c2e",
              "h-[30%]",
            ),
          },
        ]}
      />
      <div className="flex h-[60%] items-start justify-center bg-[#140c2e] pt-6 font-mono text-[11px] tracking-[.08em] text-white/40 uppercase">
        that’s the whole trick
      </div>
    </div>
  );
}
