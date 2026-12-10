"use client";

import { useRef } from "react";
import { AutohideNavbar } from "./autohide-navbar";

export default function Demo() {
  const box = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={box}
      className="relative h-full w-full overflow-y-auto overscroll-contain bg-white text-[#0a0a0a]"
    >
      <div className="sticky top-0 z-10">
        <AutohideNavbar
          container={box}
          className="border-b border-black/10 bg-white/90 backdrop-blur"
        >
          <header className="@container flex items-center justify-between gap-3 px-5 py-3.5">
            <span className="font-bold tracking-[-0.03em] whitespace-nowrap">
              The Bowl Journal
            </span>
            <button
              type="button"
              aria-label="Menu"
              className="text-xl leading-none @md:hidden"
            >
              ☰
            </button>
            <nav className="hidden gap-4 text-sm opacity-70 @md:flex">
              <a href="#r">Recipes</a>
              <a href="#s">Stories</a>
              <a href="#a">About</a>
            </nav>
          </header>
        </AutohideNavbar>
      </div>
      <article className="mx-auto max-w-[460px] space-y-4 px-6 py-8 text-[15px] leading-relaxed">
        <p className="font-mono text-[11px] opacity-50">
          scroll down, then back up ↕
        </p>
        <h3 className="text-[30px] leading-tight font-bold tracking-[-0.03em]">
          Why every great meal ends in a bowl
        </h3>
        {Array.from({ length: 10 }, (_, i) => (
          <p key={i} className="opacity-70">
            A bowl holds heat, gathers sauce and keeps everything close. It
            forgives messy assembly and rewards a slow, careful one. Paragraph{" "}
            {i + 1}
            of a story that’s mostly here to give you something to scroll.
          </p>
        ))}
      </article>
    </div>
  );
}
