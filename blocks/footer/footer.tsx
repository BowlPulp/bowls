"use client";

/**
 * Footer — a block from bowls.dev.
 * Link columns whose labels roll on hover, a newsletter line, socials, and a
 * giant wordmark that rises into view at the very bottom and lights up where
 * the cursor passes over it.
 */

import { motion } from "motion/react";
import { RollHover } from "@/components/bowls/roll-hover";

export const COLUMNS: { title: string; links: string[] }[] = [
  {
    title: "Product",
    links: ["Features", "Pricing", "Integrations", "Changelog"],
  },
  { title: "Company", links: ["About", "Customers", "Careers", "Press"] },
  { title: "Resources", links: ["Docs", "Guides", "Status", "Contact"] },
];

export type FooterBlockProps = {
  brand?: string;
  columns?: typeof COLUMNS;
  tagline?: string;
};

export default function FooterBlock({
  brand = "Ladle",
  columns = COLUMNS,
  tagline = "Dashboards your team actually opens.",
}: FooterBlockProps) {
  return (
    <footer className="overflow-hidden bg-[#0a0a0a] px-5 pt-16 text-white antialiased">
      <div className="mx-auto max-w-[1120px]">
        <div className="grid gap-12 md:grid-cols-[1.3fr_2fr]">
          <div>
            <span className="flex items-center gap-2 text-xl font-bold tracking-[-0.03em]">
              <span className="size-5 rounded-full border-[5px] border-current" />{" "}
              {brand}
            </span>
            <p className="mt-4 max-w-[30ch] text-white/55">{tagline}</p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-6 flex max-w-[340px] items-center rounded-full border border-white/15 p-1 pl-4 focus-within:border-white/40"
            >
              <input
                type="email"
                placeholder="Monthly product notes"
                aria-label="Email"
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-white/35"
              />
              <button
                type="submit"
                className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#0a0a0a]"
              >
                Subscribe
              </button>
            </form>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((c) => (
              <div key={c.title}>
                <p className="font-mono text-xs tracking-[.1em] text-white/40 uppercase">
                  {c.title}
                </p>
                <ul className="mt-4 space-y-2.5 text-[15px]">
                  {c.links.map((l) => (
                    <li key={l}>
                      <RollHover
                        text={l}
                        as="a"
                        href="#"
                        className="text-white/75 hover:text-white"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/45">
          <span>
            © {new Date().getFullYear()} {brand}, Inc.
          </span>
          <div className="flex gap-5">
            {["X", "GitHub", "LinkedIn", "YouTube"].map((s) => (
              <a key={s} href="#" className="hover:text-white">
                {s}
              </a>
            ))}
          </div>
        </div>
        {/* The giant wordmark. On hover a pool of colour follows the cursor through the letters. */}
        <motion.div
          aria-hidden
          initial={{ y: "40%", opacity: 0 }}
          whileInView={{ y: "18%", opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 80, damping: 18 }}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
            e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
          }}
          className="group/word relative mt-6 text-center text-[clamp(90px,24vw,300px)] leading-[0.8] font-black tracking-[-0.05em] select-none"
        >
          {/* solid, not translucent, so overlapping letters don't leave seams */}
          <p className="text-[#1a1a1a]">{brand.toLowerCase()}</p>
          <p
            className="absolute inset-0 bg-clip-text text-transparent opacity-0 transition-opacity duration-500 group-hover/word:opacity-100"
            style={{
              backgroundImage:
                "radial-gradient(circle 22vw at var(--x, 50%) var(--y, 50%), #0a84ff, #5e5ce6 35%, #bf5af2 60%, transparent 100%)",
            }}
          >
            {brand.toLowerCase()}
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
