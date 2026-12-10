"use client";

import { useState } from "react";
import { TabBar } from "./tab-bar";

const icon = (d: string) => (
  <svg
    viewBox="0 0 24 24"
    className="size-[22px]"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

export default function Demo() {
  const [tab, setTab] = useState("home");
  const [likes, setLikes] = useState(3);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5 bg-[#eef0f4] p-5 text-[#0a0a0a]">
      <button
        type="button"
        onClick={() => setLikes((n) => n + 1)}
        className="group flex items-center gap-2 rounded-full bg-[#0a0a0a] py-2 pr-4 pl-2 text-[13px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(0,0,0,.6)] transition-transform active:scale-95"
      >
        <span className="flex size-6 items-center justify-center rounded-full bg-[#ff4f6d] text-[12px] transition-transform group-hover:scale-110 group-active:scale-125">
          ♥
        </span>
        Send a like
      </button>
      <TabBar
        className="w-full max-w-[380px] bg-white shadow-[0_18px_40px_-18px_rgba(0,0,0,.35)]"
        active={tab}
        onChange={(id) => {
          setTab(id);
          if (id === "likes") setLikes(0);
        }}
        items={[
          {
            id: "home",
            label: "Home",
            icon: icon(
              "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
            ),
          },
          {
            id: "search",
            label: "Search",
            icon: icon("M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3"),
          },
          {
            id: "likes",
            label: "Likes",
            icon: icon(
              "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
            ),
            badge: likes,
          },
          {
            id: "me",
            label: "Profile",
            icon: icon(
              "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
            ),
          },
        ]}
      />
    </div>
  );
}
