"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, type ReactNode } from "react";

export type ZoomModalProps = {
  open: boolean;
  onClose: () => void;
  /** The thing that opens it. It grows into the dialog, and the dialog shrinks back into it. */
  trigger: (props: { layoutId: string; onClick: () => void }) => ReactNode;
  onOpen: () => void;
  title: string;
  children: ReactNode;
  /** Cover the whole window instead of the nearest positioned parent. */
  fixed?: boolean;
  className?: string;
};

/**
 * A dialog that grows out of whatever you clicked, keeping its shape, and
 * shrinks back into it when closed, so it's always clear where it came from.
 * Escape and the backdrop close it; focus moves in and back out.
 */
export function ZoomModal({ open, onClose, onOpen, trigger, title, children, fixed = false, className }: ZoomModalProps) {
  const uid = useId();
  const layoutId = `${uid}-zoom`;
  const closeBtn = useRef<HTMLButtonElement>(null);
  const back = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    back.current = document.activeElement as HTMLElement;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      back.current?.focus?.();
    };
  }, [open, onClose]);

  const pos = fixed ? "fixed" : "absolute";
  const spring = { type: "spring", stiffness: 340, damping: 32 } as const;
  return (
    <>
      {!open && trigger({ layoutId, onClick: onOpen })}
      {open && <div aria-hidden="true" style={{ visibility: "hidden" }}>{trigger({ layoutId: `${layoutId}-ghost`, onClick: () => {} })}</div>}
      <AnimatePresence>
        {open && (
          <>
            <motion.div key="shade" className={`${pos} inset-0 z-40 bg-black/40`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
            <div className={`${pos} inset-0 z-50 flex items-center justify-center p-4`} style={{ pointerEvents: "none" }}>
              <motion.div
                layoutId={layoutId}
                role="dialog"
                aria-modal="true"
                aria-label={title}
                transition={spring}
                style={{ pointerEvents: "auto", borderRadius: 24 }}
                className={`relative w-full max-w-[440px] overflow-hidden bg-white text-[#0a0a0a] shadow-[0_40px_100px_-20px_rgba(0,0,0,.5)] ${className ?? ""}`}
              >
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.12 } }} exit={{ opacity: 0, transition: { duration: 0.08 } }}>
                  <div className="flex items-start justify-between gap-3 p-5 pb-0">
                    <h2 className="text-xl font-bold tracking-[-0.02em]">{title}</h2>
                    <button ref={closeBtn} type="button" aria-label="Close" onClick={onClose} className="flex size-8 shrink-0 items-center justify-center rounded-full hover:bg-black/5">
                      ✕
                    </button>
                  </div>
                  <div className="p-5">{children}</div>
                </motion.div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
