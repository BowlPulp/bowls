"use client";

/**
 * Contact — a block from bowls.dev.
 * A friendly contact section: a heading with a hand-drawn circle, ways to
 * reach you, topic chips, and a form whose button morphs as it sends.
 */

import { useState } from "react";
import { Scribble } from "@/components/bowls/scribble";
import { MorphSubmit } from "@/components/bowls/morph-submit";

export type ContactBlockProps = {
  email?: string;
  topics?: string[];
  onSend?: (data: { name: string; email: string; topic: string; message: string }) => Promise<unknown>;
};

const field = "w-full rounded-2xl border border-black/12 bg-white px-4 py-3 text-[15px] outline-none transition-colors focus:border-black";

export default function ContactBlock({
  email = "hello@ladle.app",
  topics = ["Sales", "Support", "Partnerships", "Press", "Just saying hi"],
  onSend = () => new Promise((r) => setTimeout(r, 900)),
}: ContactBlockProps) {
  const [form, setForm] = useState({ name: "", email: "", topic: topics[0], message: "" });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <section id="contact" className="bg-[#f6f5f2] px-5 py-20 text-[#121212] antialiased">
      <div className="mx-auto grid max-w-[1120px] gap-12 md:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="text-[clamp(36px,5vw,60px)] leading-[1] font-bold tracking-[-0.045em]">
            Let’s <Scribble kind="circle" color="#ff5c39">talk</Scribble>.
          </h2>
          <p className="mt-5 max-w-[34ch] text-lg leading-relaxed text-black/55">Questions, ideas or a project in mind? We reply within one working day.</p>
          <dl className="mt-8 space-y-4 text-[15px]">
            <div>
              <dt className="font-mono text-xs tracking-[.1em] text-black/40 uppercase">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${email}`} className="font-semibold underline underline-offset-4">
                  {email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs tracking-[.1em] text-black/40 uppercase">Office</dt>
              <dd className="mt-1">12 Rua das Flores, Lisbon</dd>
            </div>
            <div>
              <dt className="font-mono text-xs tracking-[.1em] text-black/40 uppercase">Hours</dt>
              <dd className="mt-1">Mon–Fri, 9:00–18:00 WET</dd>
            </div>
          </dl>
        </div>
        <form onSubmit={(e) => e.preventDefault()} className="rounded-[28px] bg-white p-6 shadow-[0_30px_60px_-40px_rgba(0,0,0,.35)] sm:p-8">
          <div className="grid gap-3 sm:grid-cols-2">
            <input className={field} placeholder="Your name" aria-label="Name" value={form.name} onChange={set("name")} />
            <input className={field} type="email" placeholder="you@company.com" aria-label="Email" value={form.email} onChange={set("email")} />
          </div>
          <p className="mt-5 text-sm font-semibold">What’s it about?</p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setForm((f) => ({ ...f, topic: t }))}
                className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${form.topic === t ? "border-[#121212] bg-[#121212] text-white" : "border-black/12 hover:border-black/30"}`}
              >
                {t}
              </button>
            ))}
          </div>
          <textarea className={`${field} mt-5 min-h-[140px] resize-y`} placeholder="Tell us a little…" aria-label="Message" value={form.message} onChange={set("message")} />
          <div className="mt-5 flex justify-end">
            <MorphSubmit
              className="bg-[#121212] font-semibold text-white"
              successLabel="Sent, thanks!"
              errorLabel="Fill everything in"
              action={async () => {
                if (!form.name || !/\S+@\S+\.\S+/.test(form.email) || form.message.trim().length < 5) throw new Error("missing");
                await onSend(form);
              }}
            >
              Send message
            </MorphSubmit>
          </div>
        </form>
      </div>
    </section>
  );
}
