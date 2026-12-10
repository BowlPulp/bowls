"use client";

import { motion } from "motion/react";
import { WordRoller } from "./word-roller";

export default function Demo() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-[#1d1d1f] dark:text-[#f5f5f7]">
      <motion.h3
        layout
        className="text-[clamp(28px,3.6vw,44px)] leading-[1.08] font-semibold tracking-[-0.035em]"
      >
        The workspace built for{" "}
        <WordRoller
          words={["designers.", "engineers.", "founders.", "every team."]}
          className="text-[#0071e3]"
        />
      </motion.h3>
      <p className="text-[14px] text-[#6e6e73] dark:text-[#98989d]">
        One word changes, the line makes room.
      </p>
    </div>
  );
}
