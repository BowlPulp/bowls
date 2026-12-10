"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { ReactNode } from "react";

export type TiltCardProps = {
  children: ReactNode;
  /** Maximum tilt, in degrees. */
  max?: number;
  className?: string;
};

/** A card that tilts in 3D to follow the pointer. */
export function TiltCard({ children, max = 14, className }: TiltCardProps) {
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 220, damping: 18 };
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring);

  return (
    <div style={{ perspective: 700 }}>
      <motion.div
        onPointerMove={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          px.set((e.clientX - box.left) / box.width);
          py.set((e.clientY - box.top) / box.height);
        }}
        onPointerLeave={() => {
          px.set(0.5);
          py.set(0.5);
        }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}
