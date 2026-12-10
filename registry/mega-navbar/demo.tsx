"use client";

import { MegaNavbar } from "./mega-navbar";

const Item = ({ t, d, c }: { t: string; d: string; c: string }) => (
  <a
    href="#x"
    className="flex items-start gap-3 rounded-xl p-2.5 hover:bg-black/[.05]"
  >
    <span
      className="mt-0.5 size-8 shrink-0 rounded-lg"
      style={{ background: c }}
    />
    <span>
      <span className="block text-sm font-semibold">{t}</span>
      <span className="block text-xs opacity-60">{d}</span>
    </span>
  </a>
);

export default function Demo() {
  return (
    <div className="h-full w-full p-6 text-[#0a0a0a] dark:text-[#f5f5f5]">
      <MegaNavbar
        className="mx-auto max-w-[680px] rounded-2xl border border-current/10 bg-white px-4 py-2 dark:bg-[#121212]"
        logo={
          <span className="font-bold tracking-[-0.03em]">
            bowls<span className="opacity-40">.dev</span>
          </span>
        }
        action={
          <a
            href="#pro"
            className="rounded-xl bg-[#0071e3] px-3.5 py-2 text-sm font-semibold"
          >
            <span className="text-white">Get Pro</span>
          </a>
        }
        menus={[
          {
            label: "Library",
            panel: (
              <div className="grid w-[440px] grid-cols-2 gap-1 p-3 @max-2xl:grid-cols-1">
                <Item t="Components" d="64 pieces, all live" c="#ffd166" />
                <Item t="Blocks" d="Whole sections" c="#06d6a0" />
                <Item t="Templates" d="Full pages" c="#8ab4ff" />
                <Item t="Collections" d="Recipe bowls" c="#ff8fab" />
              </div>
            ),
          },
          {
            label: "Learn",
            panel: (
              <div className="w-[260px] p-3">
                <Item t="Docs" d="Install and theme" c="#c3a6ff" />
                <Item t="CLI" d="npx bowls add" c="#ffb37a" />
                <Item t="Changelog" d="Fresh every Friday" c="#a5f3c4" />
              </div>
            ),
          },
          {
            label: "Studio",
            panel: (
              <div className="flex w-[360px] flex-wrap gap-3 p-3">
                <div className="flex min-h-[110px] min-w-[140px] flex-1 flex-col justify-end rounded-xl bg-[#0a0a0a] p-4 text-white">
                  <span className="font-mono text-[10px] opacity-60">NEW</span>
                  <span className="text-lg leading-tight font-bold">
                    Sand Pour
                  </span>
                </div>
                <div className="min-w-[160px] flex-1">
                  <Item t="About" d="Who cooks" c="#e5e5e5" />
                  <Item t="Contact" d="Say hello" c="#e5e5e5" />
                </div>
              </div>
            ),
          },
          { label: "Pricing", href: "#pricing" },
        ]}
      />
      <p className="mt-6 text-center font-mono text-[11px] opacity-50">
        hover across Library → Learn → Studio · on phones it’s an accordion
      </p>
    </div>
  );
}
