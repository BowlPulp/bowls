"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { ZoomModal } from "./zoom-modal";

export default function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[inherit]">
      <ZoomModal
        open={open}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
        title="Invite to your bowl"
        trigger={({ layoutId, onClick }) => (
          <motion.button
            layoutId={layoutId}
            type="button"
            onClick={onClick}
            style={{ borderRadius: 999 }}
            className="bg-[#0071e3] px-6 py-3 text-[15px] font-semibold text-white"
          >
            <motion.span layout="position">+ Invite people</motion.span>
          </motion.button>
        )}
      >
        <p className="text-sm text-black/60">
          They’ll get an email with a link to join.
        </p>
        <input
          placeholder="name@studio.dev"
          className="mt-4 h-11 w-full rounded-xl border border-black/15 px-3.5 outline-none focus:border-black"
        />
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="mt-3 h-11 w-full rounded-xl bg-[#0071e3] font-semibold text-white"
        >
          Send invite
        </button>
      </ZoomModal>
    </div>
  );
}
