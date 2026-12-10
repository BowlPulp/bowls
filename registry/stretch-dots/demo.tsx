"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { StretchDots } from "./stretch-dots";

const SLIDES = [
  { t: "Pick a bowl", c: "#ffd166" },
  { t: "Scoop a piece", c: "#06d6a0" },
  { t: "Paste it in", c: "#8ab4ff" },
  { t: "Make it yours", c: "#ff8fab" },
  { t: "Ship it", c: "#c3a6ff" },
];

export default function Demo() {
  const [i, setI] = useState(0);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-6 text-[#0a0a0a] dark:text-[#f5f5f5]">
      <div className="relative h-[110px] w-[240px] overflow-hidden rounded-[22px]">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={i}
            className="absolute inset-0 flex items-end rounded-[22px] p-4 text-[22px] font-bold tracking-[-0.03em] text-[#0a0a0a]"
            style={{ background: SLIDES[i].c }}
            initial={{ x: 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -60, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {SLIDES[i].t}
          </motion.div>
        </AnimatePresence>
      </div>
      <StretchDots count={SLIDES.length} index={i} onChange={setI} />
    </div>
  );
}
