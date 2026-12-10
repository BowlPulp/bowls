"use client";

/**
 * Call to action — a block from bowls.dev.
 * A dark closing band with a big line, a colour-shifting word, an email field
 * that morphs as it sends, and three reassurances underneath.
 */

import { useState } from "react";
import { AuroraText } from "@/components/bowls/aurora-text";
import { MorphSubmit } from "@/components/bowls/morph-submit";

export type CtaBlockProps = {
  title?: string;
  highlight?: string;
  subtitle?: string;
  cta?: string;
  points?: string[];
  onSubmit?: (email: string) => Promise<unknown>;
};

export default function CtaBlock({
  title = "Your numbers are",
  highlight = "ready when you are.",
  subtitle = "Connect a data source and have your first dashboard live before lunch.",
  cta = "Start free",
  points = ["Free for small teams", "No card needed", "Set up in 5 minutes"],
  onSubmit = () => new Promise((r) => setTimeout(r, 900)),
}: CtaBlockProps) {
  const [email, setEmail] = useState("");
  return (
    <section className="bg-[#fafafa] px-5 py-16 antialiased">
      <div className="relative mx-auto max-w-[1120px] overflow-hidden rounded-[36px] bg-[#0a0a0a] px-6 py-16 text-center text-white md:py-24">
        <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[640px] -translate-x-1/2 rounded-full bg-[#7c3aed]/40 blur-[120px]" />
        <h2 className="relative mx-auto max-w-[16ch] text-[clamp(36px,6vw,72px)] leading-[0.98] font-bold tracking-[-0.05em]">
          {title} <AuroraText colors={["#a78bfa", "#f472b6", "#fbbf24"]}>{highlight}</AuroraText>
        </h2>
        <p className="relative mx-auto mt-5 max-w-[46ch] text-lg text-white/60">{subtitle}</p>
        <form onSubmit={(e) => e.preventDefault()} className="relative mx-auto mt-9 flex max-w-[460px] flex-wrap justify-center gap-2">
          <label htmlFor="cta-email" className="sr-only">
            Email
          </label>
          <input
            id="cta-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="h-12 min-w-[220px] flex-1 rounded-full border border-white/15 bg-white/[.07] px-5 text-white outline-none placeholder:text-white/35 focus:border-white/50"
          />
          <MorphSubmit
            className="bg-white font-semibold text-[#0a0a0a]"
            successLabel="Check your inbox"
            errorLabel="Check email"
            action={async () => {
              if (!/^\S+@\S+\.\S+$/.test(email)) throw new Error("email");
              await onSubmit(email);
            }}
          >
            {cta}
          </MorphSubmit>
        </form>
        <ul className="relative mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/55">
          {points.map((p) => (
            <li key={p} className="flex items-center gap-2">
              <span className="text-[#86efac]">✓</span> {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
