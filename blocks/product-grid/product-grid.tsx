"use client";

/**
 * Product grid — a block from bowls.dev.
 * Product cards that open a quick view by growing out of the card, with a
 * quantity picker and add-to-cart. Product photos are drawn in CSS: pass your
 * own `image` for each product.
 */

import { motion } from "motion/react";
import { useState, type ReactNode } from "react";
import { ZoomModal } from "@/components/bowls/zoom-modal";
import { NumberStepper } from "@/components/bowls/number-stepper";

export type Product = { id: string; name: string; kind: string; price: number; colors: [string, string]; note: string; image?: ReactNode };

export const PRODUCTS: Product[] = [
  { id: "tide", name: "Tide bowl", kind: "Ramen bowl · 900 ml", price: 48, colors: ["#2f6f8f", "#9fd3e6"], note: "Deep enough for a proper broth, glazed in a sea-blue that pools darker at the rim." },
  { id: "ember", name: "Ember bowl", kind: "Soup bowl · 600 ml", price: 38, colors: ["#c8643b", "#f2b48a"], note: "A warm terracotta glaze with a raw clay foot." },
  { id: "moss", name: "Moss bowl", kind: "Salad bowl · 1.2 l", price: 56, colors: ["#4f6b3a", "#b9cf94"], note: "Wide and shallow for sharing, in a celadon green." },
  { id: "honey", name: "Honey bowl", kind: "Breakfast bowl · 450 ml", price: 32, colors: ["#d79a2b", "#f7d98b"], note: "Golden glaze, chunky rim, made for oats." },
  { id: "chalk", name: "Chalk cup", kind: "Tea cup · 250 ml", price: 24, colors: ["#d9d3c7", "#ffffff"], note: "Matte outside, glossy inside." },
  { id: "plum", name: "Plum bowl", kind: "Noodle bowl · 800 ml", price: 46, colors: ["#6b2f5f", "#d7a6cb"], note: "A deep plum glaze that goes nearly black where it’s thick." },
];

function Bowl({ colors, size = 160 }: { colors: [string, string]; size?: number }) {
  const h = size * 0.5;
  return (
    <div className="relative" style={{ width: size, height: h + size * 0.16 }}>
      <div className="absolute inset-x-[8%] bottom-0 h-[14%] rounded-[50%] bg-black/15 blur-md" />
      <div className="absolute inset-x-0 top-[12%]" style={{ height: h, borderRadius: `0 0 ${size / 2}px ${size / 2}px`, background: `linear-gradient(160deg, ${colors[0]}, ${colors[0]} 55%, color-mix(in srgb, ${colors[0]} 70%, black))` }} />
      <div className="absolute inset-x-0 top-0 h-[24%] rounded-[50%]" style={{ background: `radial-gradient(ellipse at 50% 60%, ${colors[1]}, color-mix(in srgb, ${colors[1]} 70%, ${colors[0]}))`, boxShadow: `inset 0 -6px 10px rgba(0,0,0,.12), 0 0 0 3px ${colors[0]}` }} />
    </div>
  );
}

export type ProductGridBlockProps = { title?: string; products?: Product[]; currency?: string; onAdd?: (p: Product, qty: number) => void };

export default function ProductGridBlock({ title = "The everyday set", products = PRODUCTS, currency = "$", onAdd }: ProductGridBlockProps) {
  const [open, setOpen] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState<string | null>(null);
  const add = (p: Product, n: number) => {
    onAdd?.(p, n);
    setAdded(p.id);
    setTimeout(() => setAdded((a) => (a === p.id ? null : a)), 1400);
  };

  return (
    <section className="bg-[#f4efe7] px-5 py-20 text-[#1d1a17] antialiased">
      <div className="mx-auto max-w-[1120px]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[clamp(34px,4.5vw,54px)] leading-none font-black tracking-[-0.045em]">{title}</h2>
          <p className="font-mono text-xs opacity-60">{products.length} pieces · free shipping over {currency}80</p>
        </div>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <ZoomModal
              key={p.id}
              fixed
              open={open === p.id}
              onOpen={() => (setQty(1), setOpen(p.id))}
              onClose={() => setOpen(null)}
              title={p.name}
              trigger={({ layoutId, onClick }) => (
                <motion.article layoutId={layoutId} className="group flex flex-col overflow-hidden rounded-[28px] bg-white">
                  <button type="button" onClick={onClick} className="relative flex h-[230px] items-center justify-center bg-[#efe6d8] transition-colors group-hover:bg-[#e8dccb]">
                    <motion.span whileHover={{ y: -6, rotate: -2 }} transition={{ type: "spring", stiffness: 300, damping: 14 }}>
                      {p.image ?? <Bowl colors={p.colors} />}
                    </motion.span>
                    <span className="absolute right-4 bottom-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold opacity-0 shadow-sm transition-opacity group-hover:opacity-100">Quick view</span>
                  </button>
                  <div className="flex items-center justify-between gap-3 p-5">
                    <div>
                      <h3 className="text-lg font-bold tracking-[-0.02em]">{p.name}</h3>
                      <p className="text-sm opacity-60">{p.kind}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-lg font-semibold">
                        {currency}
                        {p.price}
                      </span>
                      <button
                        type="button"
                        onClick={() => add(p, 1)}
                        className="min-w-[64px] rounded-full border-[1.5px] border-[#1d1a17] px-3.5 py-1.5 text-xs font-semibold hover:bg-[#1d1a17] hover:text-white"
                      >
                        {added === p.id ? "Added ✓" : "Add"}
                      </button>
                    </div>
                  </div>
                </motion.article>
              )}
            >
              <div className="grid gap-6 sm:grid-cols-[1fr_1.1fr]">
                <div className="flex min-h-[220px] items-center justify-center rounded-[22px] bg-[#efe6d8]">{p.image ?? <Bowl colors={p.colors} size={190} />}</div>
                <div>
                  <p className="text-sm opacity-60">{p.kind}</p>
                  <p className="mt-1 font-mono text-2xl font-semibold">
                    {currency}
                    {p.price}
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed opacity-80">{p.note}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <NumberStepper value={qty} onChange={setQty} min={1} max={9} />
                    <button type="button" onClick={() => (add(p, qty), setOpen(null))} className="h-12 flex-1 rounded-full bg-[#1d1a17] px-6 font-semibold text-white">
                      Add {qty} · {currency}
                      {p.price * qty}
                    </button>
                  </div>
                </div>
              </div>
            </ZoomModal>
          ))}
        </div>
      </div>
    </section>
  );
}
