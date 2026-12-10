"use client";

import { AnimatePresence, motion, useDragControls } from "motion/react";
import { useEffect, type ReactNode } from "react";

export type BottomSheetProps = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
  /** Sheet colour. */
  color?: string;
  /** Fill the whole window instead of the nearest positioned parent. */
  fixed?: boolean;
  className?: string;
};

/**
 * A mobile-style sheet that slides up from the bottom. Drag the handle down
 * (or flick it) to dismiss; tap the backdrop or press Escape too.
 */
export function BottomSheet({ open, onClose, children, title, color = "#fff", fixed = false, className }: BottomSheetProps) {
  const controls = useDragControls();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const pos = fixed ? "fixed" : "absolute";
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            className={`${pos} inset-0 z-40 bg-black/40`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            key="sheet"
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className={`${pos} inset-x-0 bottom-0 z-50 max-h-[85%] overflow-hidden rounded-t-[28px] shadow-[0_-20px_60px_-20px_rgba(0,0,0,.4)] ${className ?? ""}`}
            style={{ background: color }}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
            drag="y"
            dragControls={controls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.05, bottom: 0.9 }}
            onDragEnd={(_, info) => (info.offset.y > 90 || info.velocity.y > 500) && onClose()}
          >
            <div className="flex cursor-grab touch-none justify-center pt-3 pb-2 active:cursor-grabbing" onPointerDown={(e) => controls.start(e)}>
              <span className="h-1.5 w-10 rounded-full bg-black/20" />
            </div>
            {title && <p className="px-6 pb-1 text-lg font-bold tracking-[-0.02em]">{title}</p>}
            <div className="overflow-y-auto px-6 pb-6">{children}</div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
