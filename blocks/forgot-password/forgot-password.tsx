"use client";

/**
 * Forgot password — a block from bowls.dev.
 * Ask for an email, then swap to a "check your inbox" step with the address,
 * a shortcut to the mail app and a resend link that counts down before it unlocks.
 */

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

export type ForgotPasswordBlockProps = {
  onSubmit?: (email: string) => Promise<unknown>;
  /** Seconds before "Resend" unlocks. */
  cooldown?: number;
};

export default function ForgotPasswordBlock({
  onSubmit = () => new Promise((r) => setTimeout(r, 900)),
  cooldown = 30,
}: ForgotPasswordBlockProps) {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [left, setLeft] = useState(0);

  useEffect(() => {
    if (!left) return;
    const t = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);

  const send = async () => {
    setBusy(true);
    try {
      await onSubmit(email);
      setSent(true);
      setLeft(cooldown);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="flex min-h-[640px] items-center justify-center bg-[#f5f5f7] px-5 py-16 text-[#1d1d1f] antialiased">
      <div className="w-full max-w-[360px]">
        <AnimatePresence mode="wait" initial={false}>
          {!sent ? (
            <motion.form
              key="ask"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
            >
              <span
                className="flex size-10 items-center justify-center rounded-[11px] bg-white ring-1 ring-black/[.08]"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-[18px]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="4" y="11" width="16" height="10" rx="2.5" />
                  <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                </svg>
              </span>
              <h1 className="mt-6 text-[26px] leading-tight font-semibold tracking-[-0.03em]">
                Reset your password
              </h1>
              <p className="mt-1 text-[14px] text-[#6e6e73]">
                Enter the email you signed up with and we’ll send you a link.
              </p>
              <label className="mt-7 block">
                <span className="mb-1.5 block text-[13px] font-medium">
                  Email
                </span>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="h-11 w-full rounded-[10px] bg-white px-3.5 text-[14px] ring-1 ring-black/[.1] outline-none placeholder:text-[#86868b] focus:ring-2 focus:ring-[#0071e3]"
                />
              </label>
              <button
                type="submit"
                disabled={busy}
                className="mt-4 flex h-11 w-full items-center justify-center rounded-[10px] bg-[#1d1d1f] text-[14px] font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-70"
              >
                {busy ? (
                  <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                ) : (
                  "Send reset link"
                )}
              </button>
              <a
                href="#"
                className="mt-5 block text-center text-[13px] text-[#6e6e73] hover:text-[#1d1d1f]"
              >
                ← Back to sign in
              </a>
            </motion.form>
          ) : (
            <motion.div
              key="sent"
              role="status"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <motion.span
                initial={{ scale: 0.6 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 18 }}
                className="flex size-10 items-center justify-center rounded-full bg-[#34c759] text-white"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                </svg>
              </motion.span>
              <h1 className="mt-6 text-[26px] leading-tight font-semibold tracking-[-0.03em]">
                Check your inbox
              </h1>
              <p className="mt-1 text-[14px] text-[#6e6e73]">
                We sent a reset link to{" "}
                <span className="font-medium text-[#1d1d1f]">{email}</span>. It
                expires in 30 minutes.
              </p>
              <a
                href="mailto:"
                className="mt-7 flex h-11 w-full items-center justify-center rounded-[10px] bg-[#1d1d1f] text-[14px] font-medium text-white hover:opacity-90"
              >
                Open email app
              </a>
              <p className="mt-5 text-center text-[13px] text-[#6e6e73]">
                Didn’t get it?{" "}
                <button
                  type="button"
                  disabled={left > 0 || busy}
                  onClick={send}
                  className="font-medium text-[#1d1d1f] tabular-nums hover:underline disabled:text-[#86868b] disabled:no-underline"
                >
                  {left > 0 ? `Resend in ${left}s` : "Resend"}
                </button>
                {" · "}
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="hover:text-[#1d1d1f]"
                >
                  Use another email
                </button>
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
