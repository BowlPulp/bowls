"use client";

/**
 * Testimonials — a block from bowls.dev.
 * A wall of quotes in three columns that tilt toward the cursor, with one big
 * featured quote on a dark card. Replace QUOTES with your customers' words.
 */

import { motion } from "motion/react";
import { TiltCard } from "@/components/bowls/tilt-card";

export type Quote = { text: string; name: string; role: string; color: string; featured?: boolean };

export const QUOTES: Quote[] = [
  { text: "We replaced three tools and a weekly spreadsheet ritual with Ladle. Monday meetings are twenty minutes shorter.", name: "Ana Ruiz", role: "COO, Fernway", color: "#7c3aed", featured: true },
  { text: "Set up before my coffee got cold.", name: "Tom Ekwueme", role: "Founder, Paperboat", color: "#f59e0b" },
  { text: "The alerts are the first ones my team doesn’t mute.", name: "Lena Park", role: "Head of Data, Lumen", color: "#ec4899" },
  { text: "Our investors now ask for the Ladle link instead of a deck.", name: "Jonas Weber", role: "CEO, Halcyon", color: "#06b6d4" },
  { text: "Plain-English questions in, correct charts out. Feels like cheating.", name: "Priya Nair", role: "Analyst, Northbeam", color: "#22c55e" },
  { text: "Support answered on a Sunday. With a fix.", name: "Sam Ortega", role: "CTO, Oddfellow", color: "#ef4444" },
];

const initials = (n: string) => n.split(" ").map((p) => p[0]).join("");

export type TestimonialsBlockProps = { title?: string; quotes?: Quote[] };

export default function TestimonialsBlock({ title = "Loved by people who read charts for a living", quotes = QUOTES }: TestimonialsBlockProps) {
  return (
    <section id="customers" className="bg-[#fafafa] px-5 py-20 text-[#0a0a0a] antialiased">
      <div className="mx-auto max-w-[1120px]">
        <h2 className="max-w-[680px] text-[clamp(34px,5vw,56px)] leading-[1] font-bold tracking-[-0.045em]">{title}</h2>
        <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {quotes.map((q, i) => (
            <motion.div
              key={q.name}
              className="break-inside-avoid"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: (i % 3) * 0.08 }}
            >
              <TiltCard max={6} className="block">
                <figure className={`rounded-[24px] p-6 ${q.featured ? "bg-[#0a0a0a] text-white" : "border border-black/10 bg-white"}`}>
                  <p className={`text-sm ${q.featured ? "text-[#fbbf24]" : "text-[#f59e0b]"}`}>★★★★★</p>
                  <blockquote className={`mt-3 leading-relaxed ${q.featured ? "text-[22px] font-semibold tracking-[-0.015em]" : "text-[16px]"}`}>“{q.text}”</blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: q.color }}>
                      {initials(q.name)}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold">{q.name}</span>
                      <span className={`block text-xs ${q.featured ? "text-white/55" : "text-black/50"}`}>{q.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
