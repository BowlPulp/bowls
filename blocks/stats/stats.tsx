"use client";

/**
 * Stats — a block from bowls.dev.
 * A dark band of big numbers that count up when they scroll into view, each
 * with a label and a short line of context.
 */

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { NumberTicker } from "@/components/bowls/number-ticker";

export type Stat = { value: number; prefix?: string; suffix?: string; decimals?: number; label: string; note: string };

export const STATS: Stat[] = [
  { value: 12000, suffix: "+", label: "teams on board", note: "from two-person startups to banks" },
  { value: 4.2, suffix: "M", decimals: 1, label: "charts viewed a week", note: "and every one under 200 ms" },
  { value: 99.99, suffix: "%", decimals: 2, label: "uptime this year", note: "with a public status page" },
  { value: 4.9, suffix: "/5", decimals: 1, label: "average rating", note: "from 1,800+ reviews" },
];

export type StatsBlockProps = { title?: string; stats?: Stat[] };

export default function StatsBlock({ title = "Numbers we’re proud of", stats = STATS }: StatsBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.4 });
  return (
    <section className="bg-[#0a0a0a] px-5 py-20 text-white antialiased">
      <div ref={ref} className="mx-auto max-w-[1120px]">
        <p className="font-mono text-xs tracking-[.1em] text-white/45 uppercase">{title}</p>
        <div className="mt-10 grid gap-px overflow-hidden rounded-[26px] bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              animate={seen ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="bg-[#0a0a0a] p-7"
            >
              <NumberTicker
                value={seen ? s.value : 0}
                prefix={s.prefix}
                suffix={s.suffix}
                decimals={s.decimals}
                duration={1.4}
                className="text-[clamp(40px,5vw,56px)] leading-none font-bold tracking-[-0.045em]"
              />
              <p className="mt-3 font-semibold">{s.label}</p>
              <p className="mt-1 text-sm text-white/50">{s.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
