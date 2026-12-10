"use client";

import { useRef } from "react";
import { ScrollProgress } from "./scroll-progress";

const NOTES = [
  [
    "Faster sync",
    "Workspaces now sync changes in under 200 ms, even on large projects with thousands of files.",
  ],
  [
    "Offline mode",
    "Keep editing on a plane. Everything you change is queued and merged the moment you reconnect.",
  ],
  [
    "Shared views",
    "Save a set of filters as a view and share it with your team. Views update for everyone.",
  ],
  [
    "Audit log",
    "Admins can see who changed what, and when, with exports to CSV for compliance reviews.",
  ],
  [
    "Smarter search",
    "Search now understands typos and synonyms, and ranks recent files higher.",
  ],
  [
    "New shortcuts",
    "Press ⌘K anywhere to jump between projects, people and settings without touching the mouse.",
  ],
  [
    "Fewer clicks",
    "Invites, role changes and billing updates now happen in one panel instead of three.",
  ],
];

export default function Demo() {
  const box = useRef<HTMLDivElement>(null);
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[inherit] text-[#1d1d1f] dark:text-[#f5f5f7]">
      <ScrollProgress
        container={box}
        className="absolute inset-x-0 top-0 z-10"
      />
      {/* The wrapper places the ring; the ring itself stays relative. */}
      <div className="absolute right-4 bottom-4 z-10">
        <ScrollProgress
          container={box}
          variant="ring"
          className="bg-white shadow-[0_8px_24px_-8px_rgba(0,0,0,.35)] ring-1 ring-black/[.06] dark:bg-[#1c1c1e] dark:ring-white/[.08]"
        />
      </div>
      <div
        ref={box}
        className="h-full overflow-y-auto overscroll-contain px-6 py-10 [scrollbar-width:none] md:px-10"
      >
        <article className="mx-auto max-w-[560px]">
          <p className="font-mono text-[11px] text-[#86868b]">
            Scroll the article ↓
          </p>
          <p className="mt-4 text-[13px] font-medium text-[#86868b]">
            Release notes · v4.2
          </p>
          <h3 className="mt-1 text-[clamp(26px,4vw,40px)] leading-[1.05] font-semibold tracking-[-0.035em]">
            Everything new this month
          </h3>
          <div className="mt-8 space-y-7">
            {NOTES.map(([t, d]) => (
              <section key={t}>
                <h4 className="text-[17px] font-semibold tracking-[-0.01em]">
                  {t}
                </h4>
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#6e6e73] dark:text-[#98989d]">
                  {d}
                </p>
              </section>
            ))}
          </div>
          <p className="mt-10 pb-6 text-[13px] text-[#86868b]">
            That’s the end. The ring has turned into a back-to-top button.
          </p>
        </article>
      </div>
    </div>
  );
}
