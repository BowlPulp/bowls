"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react";
import { useRef, useState, type ReactNode, type RefObject } from "react";

export type AutohideNavbarProps = {
  children: ReactNode;
  /** Show a reading-progress line along the bottom edge. */
  progress?: boolean;
  /** Progress line colour. */
  color?: string;
  /** The scrolling element, if it isn't the page. */
  container?: RefObject<HTMLElement | null>;
  className?: string;
};

/**
 * A navbar that slips out of the way when you scroll down to read and slides
 * back the moment you scroll up, with an optional progress line along its edge.
 * Put it in a sticky or fixed wrapper.
 */
export function AutohideNavbar({
  children,
  progress = true,
  color = "#0071e3",
  container,
  className,
}: AutohideNavbarProps) {
  const { scrollY, scrollYProgress } = useScroll({ container });
  const bar = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);

  useMotionValueEvent(scrollY, "change", (y) => {
    const d = y - last.current;
    last.current = y;
    if (y < 60) setHidden(false);
    else if (d > 4) setHidden(true);
    else if (d < -4) setHidden(false);
  });

  return (
    <motion.div
      className={`relative ${className ?? ""}`}
      animate={{ y: hidden ? "-110%" : "0%" }}
      transition={{ type: "spring", stiffness: 420, damping: 38 }}
    >
      {children}
      {progress && (
        <motion.span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[2px] origin-left"
          style={{ scaleX: bar, background: color }}
        />
      )}
    </motion.div>
  );
}
