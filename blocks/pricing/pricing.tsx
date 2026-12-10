"use client";

/**
 * Pricing — a block from bowls.dev.
 * Three plans with a monthly / yearly switch: prices roll to the new number,
 * the yearly saving shows as a badge, and the popular plan stands out.
 * Edit PLANS (or pass your own) to make it yours.
 */

import { motion } from "motion/react";
import { useState } from "react";
import { SpringToggle } from "@/components/bowls/spring-toggle";
import { NumberTicker } from "@/components/bowls/number-ticker";

export type PricingPlan = {
  name: string;
  /** Price per month when billed monthly. 0 shows "Free". */
  monthly: number;
  /** Price per month when billed yearly. */
  yearly: number;
  blurb: string;
  features: string[];
  cta: string;
  href?: string;
  featured?: boolean;
};

export const PLANS: PricingPlan[] = [
  {
    name: "Starter",
    monthly: 0,
    yearly: 0,
    blurb: "For side projects and trying things out.",
    features: ["Up to 3 projects", "Community support", "Basic analytics"],
    cta: "Start free",
  },
  {
    name: "Team",
    monthly: 24,
    yearly: 19,
    blurb: "For small teams shipping every week.",
    features: ["Unlimited projects", "Priority support", "Advanced analytics", "Roles & permissions"],
    cta: "Start a 14-day trial",
    featured: true,
  },
  {
    name: "Business",
    monthly: 49,
    yearly: 39,
    blurb: "For companies that need control.",
    features: ["Everything in Team", "SSO & audit log", "99.9% uptime SLA", "Dedicated manager"],
    cta: "Talk to sales",
  },
];

export type PricingBlockProps = {
  plans?: PricingPlan[];
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  /** Unit shown after the price. */
  unit?: string;
};

export default function PricingBlock({
  plans = PLANS,
  eyebrow = "Pricing",
  title = "Simple, per seat.",
  subtitle = "Start free, upgrade when your team grows. Cancel any time.",
  unit = "/ seat / mo",
}: PricingBlockProps) {
  const [yearly, setYearly] = useState(true);
  const saving = Math.max(...plans.map((p) => (p.monthly ? Math.round((1 - p.yearly / p.monthly) * 100) : 0)));

  return (
    <section id="pricing" className="bg-[#f6f5f2] px-5 py-20 text-[#0a0a0a] antialiased md:py-28">
      <div className="mx-auto max-w-[1120px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[560px]">
            <p className="font-mono text-xs tracking-[.1em] text-black/45 uppercase">{eyebrow}</p>
            <h2 className="mt-3 text-[clamp(36px,5vw,60px)] leading-[0.98] font-bold tracking-[-0.045em]">{title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-black/55">{subtitle}</p>
          </div>
          <div className="flex items-center gap-3 rounded-full border border-black/10 bg-white py-2 pr-3 pl-4 text-sm font-medium">
            <span className={yearly ? "text-black/45" : ""}>Monthly</span>
            <SpringToggle label="Bill yearly" checked={yearly} onCheckedChange={setYearly} />
            <span className={yearly ? "" : "text-black/45"}>Yearly</span>
            {saving > 0 && (
              <motion.span
                animate={{ opacity: yearly ? 1 : 0.35, scale: yearly ? 1 : 0.92 }}
                className="rounded-full bg-[#dcfce7] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#15803d]"
              >
                −{saving}%
              </motion.span>
            )}
          </div>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {plans.map((p, i) => {
            const price = yearly ? p.yearly : p.monthly;
            return (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ type: "spring", stiffness: 220, damping: 24, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className={`relative flex flex-col rounded-[28px] p-7 ${
                  p.featured ? "bg-[#0a0a0a] text-white shadow-[0_30px_60px_-30px_rgba(0,0,0,.6)] md:-my-3 md:py-10" : "border border-black/10 bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="text-lg font-semibold">{p.name}</p>
                  {p.featured && <span className="rounded-full bg-white px-2.5 py-1 font-mono text-[10px] font-semibold text-black">MOST POPULAR</span>}
                </div>
                <p className={`mt-2 text-sm ${p.featured ? "text-white/60" : "text-black/55"}`}>{p.blurb}</p>

                <div className="mt-7 flex h-[56px] items-baseline gap-1.5">
                  {price === 0 ? (
                    <span className="text-[52px] leading-none font-bold tracking-[-0.045em]">Free</span>
                  ) : (
                    <>
                      <NumberTicker value={price} prefix="$" className="text-[52px] leading-none font-bold tracking-[-0.045em]" />
                      <span className={`text-sm ${p.featured ? "text-white/55" : "text-black/45"}`}>{unit}</span>
                    </>
                  )}
                </div>
                <p className={`h-5 font-mono text-[11px] ${p.featured ? "text-white/45" : "text-black/40"}`}>
                  {price === 0 ? "free forever" : yearly ? `billed yearly · $${price * 12}/seat` : "billed monthly"}
                </p>

                <a
                  href={p.href ?? "#"}
                  className={`mt-7 flex h-12 items-center justify-center rounded-full text-[15px] font-semibold transition-transform active:scale-[.98] ${
                    p.featured ? "bg-white text-[#0a0a0a] hover:bg-white/90" : "border-[1.5px] border-[#0a0a0a] hover:bg-[#0a0a0a] hover:text-white"
                  }`}
                >
                  {p.cta}
                </a>

                <ul className={`mt-7 space-y-3 border-t pt-6 text-[15px] ${p.featured ? "border-white/15" : "border-black/10"}`}>
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${p.featured ? "bg-white text-black" : "bg-[#0a0a0a] text-white"}`}
                      >
                        <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12.5 10 17l9-10" />
                        </svg>
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-10 text-center text-sm text-black/50">
          Prices in USD. Need more than 100 seats?{" "}
          <a href="#" className="font-semibold text-black underline underline-offset-4">
            Get a custom quote
          </a>
        </p>
      </div>
    </section>
  );
}
