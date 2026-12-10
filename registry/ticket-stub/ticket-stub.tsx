"use client";

import { motion, useMotionValue, useTransform, animate } from "motion/react";
import { useState, type ReactNode } from "react";

export type TicketStubProps = {
  /** The main part of the ticket. */
  children: ReactNode;
  /** The tear-off stub on the right. */
  stub: ReactNode;
  /** Ticket colour. */
  color?: string;
  /** Called once the stub is torn off. */
  onTear?: () => void;
  /** Accessible name for tearing the stub with the keyboard. */
  label?: string;
  className?: string;
};

/**
 * A paper ticket with a perforated stub. Drag the stub down to tear it off;
 * it swings away and drops, then a new one slots back in.
 */
export function TicketStub({ children, stub, color = "#fff4e0", onTear, label = "Tear off the stub", className }: TicketStubProps) {
  const y = useMotionValue(0);
  const rotate = useTransform(y, [0, 120], [0, 14]);
  const [torn, setTorn] = useState(false);

  const tear = async () => {
    if (torn) return;
    setTorn(true);
    onTear?.();
    await animate(y, 420, { duration: 0.6, ease: [0.5, 0, 0.9, 0.4] });
    y.set(-40);
    setTorn(false);
    animate(y, 0, { type: "spring", stiffness: 260, damping: 20 });
  };

  // notched edges and dotted perforation, drawn with masks so they show the page behind
  const notch = "radial-gradient(circle 9px at 0 50%, transparent 98%, #000 100%)";
  return (
    <div className={`flex select-none drop-shadow-[0_16px_24px_rgba(0,0,0,.22)] ${className ?? ""}`}>
      <div
        className="relative flex-1 rounded-l-2xl"
        style={{ background: color, WebkitMask: `radial-gradient(circle 9px at 100% 50%, transparent 98%, #000 100%)`, mask: `radial-gradient(circle 9px at 100% 50%, transparent 98%, #000 100%)` }}
      >
        {children}
      </div>
      <motion.div
        role="button"
        tabIndex={0}
        aria-label={label}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), tear())}
        drag={torn ? false : "y"}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.6 }}
        onDragEnd={(_, info) => (info.offset.y > 60 || info.velocity.y > 600 ? tear() : undefined)}
        style={{ y, rotate, transformOrigin: "0% 0%", background: color, WebkitMask: notch, mask: notch }}
        className="relative w-[34%] cursor-grab rounded-r-2xl active:cursor-grabbing"
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-3 left-0 border-l-2 border-dashed"
          style={{ borderColor: "color-mix(in srgb, currentColor 30%, transparent)" }}
        />
        {stub}
      </motion.div>
    </div>
  );
}
