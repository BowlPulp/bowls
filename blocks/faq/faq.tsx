"use client";

/**
 * FAQ — a block from bowls.dev.
 * Questions on the right, a heading and a contact nudge on the left. Answers
 * open with a smooth height animation and the + turns into ×. One open at a time.
 */

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export const QUESTIONS: [string, string][] = [
  ["How long does setup take?", "About five minutes. Connect a data source, pick a starter dashboard, and invite your team."],
  ["Can I cancel any time?", "Yes. Plans are month to month unless you choose yearly, and you can export everything whenever you like."],
  ["Do you store our data?", "We store the dashboards you build and cache query results for speed. Raw data stays in your own database."],
  ["Is there a free plan?", "Starter is free forever for up to three dashboards. No card needed."],
  ["Do you offer discounts?", "Yes: 50% off for non-profits and schools, and the first year free for startups in our partner programmes."],
];

export type FaqBlockProps = { title?: string; questions?: [string, string][]; contact?: string };

export default function FaqBlock({ title = "Questions, answered.", questions = QUESTIONS, contact = "hello@ladle.app" }: FaqBlockProps) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-[#fafafa] px-5 py-20 text-[#0a0a0a] antialiased">
      <div className="mx-auto grid max-w-[1120px] gap-10 md:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 className="text-[clamp(34px,5vw,56px)] leading-[1] font-bold tracking-[-0.045em]">{title}</h2>
          <p className="mt-5 max-w-[32ch] leading-relaxed text-black/55">
            Can’t find what you’re looking for?{" "}
            <a href={`mailto:${contact}`} className="font-semibold text-black underline underline-offset-4">
              Write to us
            </a>
            , a human replies within a day.
          </p>
        </div>
        <div className="border-t border-black/15">
          {questions.map(([q, a], i) => {
            const on = open === i;
            return (
              <div key={q} className="border-b border-black/10">
                <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : i)} className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold">
                  {q}
                  <motion.span
                    animate={{ rotate: on ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 22 }}
                    className={`flex size-8 shrink-0 items-center justify-center rounded-full text-xl leading-none transition-colors ${on ? "bg-[#0a0a0a] text-white" : "bg-black/[.05]"}`}
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 32 }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[56ch] pb-6 leading-relaxed text-black/60">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
