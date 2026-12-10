"use client";

import { useEffect, useState } from "react";
import { Leaderboard } from "./leaderboard";

const START = [
  { id: "ramen", name: "Ramen", score: 4200, color: "#0071e3" },
  { id: "poke", name: "Poke", score: 3900, color: "#06d6a0" },
  { id: "pho", name: "Pho", score: 3650, color: "#ffb703" },
  { id: "bibim", name: "Bibimbap", score: 3300, color: "#3a86ff" },
  { id: "acai", name: "Açaí", score: 3100, color: "#9b5de5" },
  { id: "buddha", name: "Buddha bowl", score: 2800, color: "#ef476f" },
];

export default function Demo() {
  const [rows, setRows] = useState(START);
  useEffect(() => {
    const t = setInterval(() => {
      setRows((rs) =>
        rs.map((r) => ({
          ...r,
          score: r.score + Math.round(Math.random() * 700),
        })),
      );
    }, 1800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="flex h-full w-full items-center justify-center p-6 text-[#0a0a0a] dark:text-[#f5f5f5]">
      <div className="w-full max-w-[380px]">
        <p className="mb-2 font-mono text-[11px] tracking-[.08em] uppercase opacity-50">
          most ordered · live
        </p>
        <Leaderboard rows={rows} />
      </div>
    </div>
  );
}
