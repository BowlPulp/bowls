"use client";

import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef, type ReactNode, type RefObject } from "react";

export type ParallaxLayer = {
  content: ReactNode;
  /** How fast it moves relative to the scroll. 0 stays put, 1 moves the full distance. Negative goes the other way. */
  speed: number;
};

export type ParallaxLayersProps = {
  layers: ParallaxLayer[];
  /** Height of the scene, in px. */
  height?: number;
  /** How far (px) a speed-1 layer travels across the scene's time on screen. */
  distance?: number;
  /** The scrolling element, if it isn't the page. Give it position: relative. */
  container?: RefObject<HTMLElement | null>;
  className?: string;
};

/**
 * A scene made of layers that drift at different speeds as it scrolls past,
 * so far things move slowly and near things rush by — depth without 3D.
 */
export function ParallaxLayers({ layers, height = 420, distance = 260, container, className }: ParallaxLayersProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, container, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ""}`} style={{ height }}>
      {layers.map((l, i) => (
        <Layer key={i} progress={smooth} speed={l.speed} distance={distance}>
          {l.content}
        </Layer>
      ))}
    </div>
  );
}

function Layer({ progress, speed, distance, children }: { progress: MotionValue<number>; speed: number; distance: number; children: ReactNode }) {
  const y = useTransform(progress, [0, 1], [distance * speed, -distance * speed]);
  return (
    <motion.div className="pointer-events-none absolute inset-0" style={{ y }}>
      {children}
    </motion.div>
  );
}
