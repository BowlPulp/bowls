"use client";

import { useState } from "react";
import { HoverNavbar } from "./hover-navbar";

const LINKS = [
  { label: "Product", href: "#product" },
  { label: "Recipes", href: "#recipes" },
  { label: "Pricing", href: "#pricing" },
  { label: "Changelog", href: "#changelog" },
  { label: "Docs", href: "#docs" },
];

export default function Demo() {
  const [current, setCurrent] = useState("#recipes");
  return (
    <div
      className="flex h-full w-full items-center justify-center p-6 text-[#0a0a0a] dark:text-[#f5f5f5]"
      onClickCapture={(e) => {
        const a = (e.target as HTMLElement).closest("a");
        if (a) {
          e.preventDefault();
          setCurrent(a.getAttribute("href")!);
        }
      }}
    >
      <HoverNavbar
        className="w-full max-w-[720px] rounded-2xl border border-current/10 bg-white px-4 py-2.5 dark:bg-[#121212]"
        logo={
          <span className="flex items-center gap-2 font-bold tracking-[-0.03em]">
            <span className="size-5 rounded-full bg-current" />
            Broth
          </span>
        }
        links={LINKS}
        current={current}
        action={
          <a
            href="#signin"
            className="rounded-xl border border-current/15 px-3.5 py-2 text-sm font-semibold"
          >
            Sign in
          </a>
        }
      />
    </div>
  );
}
