"use client";

import { motion, useMotionValue, useTransform, animate } from "motion/react";
import { useState, type ReactNode } from "react";

export type SwipeDeckProps<T> = {
  items: T[];
  /** Draws one card. */
  render: (item: T) => ReactNode;
  /** Key for each item. */
  getKey: (item: T) => string;
  /** Called when a card is thrown off, with the direction it went. */
  onSwipe?: (item: T, dir: "left" | "right") => void;
  /** How many cards of the pile are visible. */
  visible?: number;
  className?: string;
};

/**
 * A pile of cards. Drag the top one and throw it left or right, and it tucks
 * back in at the bottom of the pile. Arrow keys work too.
 */
export function SwipeDeck<T>({ items, render, getKey, onSwipe, visible = 3, className }: SwipeDeckProps<T>) {
  const [order, setOrder] = useState(items);
  const cycle = (dir: "left" | "right") => {
    onSwipe?.(order[0], dir);
    setOrder((o) => [...o.slice(1), o[0]]);
  };

  return (
    <div
      role="group"
      aria-roledescription="card deck"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") cycle("left");
        if (e.key === "ArrowRight") cycle("right");
      }}
      className={`relative outline-none ${className ?? ""}`}
    >
      {order
        .slice(0, visible)
        .map((item, i) => (
          <DeckCard key={getKey(item)} depth={i} onThrow={cycle}>
            {render(item)}
          </DeckCard>
        ))
        .reverse()}
    </div>
  );
}

function DeckCard({ depth, onThrow, children }: { depth: number; onThrow: (dir: "left" | "right") => void; children: ReactNode }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 220], [-18, 18]);
  const top = depth === 0;

  return (
    <motion.div
      className="absolute inset-0 touch-pan-y"
      style={{ x, rotate, zIndex: 10 - depth, cursor: top ? "grab" : "default" }}
      initial={false}
      animate={{ scale: 1 - depth * 0.06, y: depth * 14, opacity: depth > 2 ? 0 : 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
      drag={top ? "x" : false}
      dragElastic={0.9}
      dragSnapToOrigin={false}
      whileDrag={{ cursor: "grabbing", scale: 1.03 }}
      onDragEnd={(_, info) => {
        const fast = Math.abs(info.velocity.x) > 500;
        const far = Math.abs(x.get()) > 110;
        if (fast || far) {
          const dir = (info.velocity.x || x.get()) > 0 ? "right" : "left";
          animate(x, dir === "right" ? 600 : -600, { duration: 0.25 }).then(() => {
            onThrow(dir);
            x.set(0);
          });
        } else animate(x, 0, { type: "spring", stiffness: 400, damping: 30 });
      }}
    >
      {children}
    </motion.div>
  );
}
