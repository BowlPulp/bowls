"use client";

import { useRef, useState } from "react";
import { AchievementToast, type Achievement } from "./achievement-toast";

const LIST: Omit<Achievement, "id">[] = [
  { title: "First bowl", description: "Copied your first component", xp: 50 },
  {
    title: "Night owl",
    description: "Shipped after midnight",
    xp: 120,
    icon: <span className="text-xl">🦉</span>,
  },
  {
    title: "Speedrunner",
    description: "Landing page in 15 minutes",
    xp: 300,
    icon: <span className="text-xl">⚡</span>,
  },
];

export default function Demo() {
  const [current, setCurrent] = useState<Achievement | null>(null);
  const n = useRef(0);
  const unlock = () => {
    const a = LIST[n.current % LIST.length];
    n.current++;
    setCurrent({ ...a, id: n.current });
  };
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center px-4">
      <AchievementToast
        achievement={current}
        onDone={() => setCurrent(null)}
        className="absolute inset-x-4 top-6"
      />
      <button
        type="button"
        onClick={unlock}
        className="mt-16 min-h-10 rounded-full bg-[#fbbf24] px-5 text-[13px] font-semibold text-[#0a0a0a] shadow-[0_8px_20px_-8px_#fbbf24] transition-transform active:scale-95"
      >
        Unlock achievement
      </button>
    </div>
  );
}
