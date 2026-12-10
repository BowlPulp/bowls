"use client";

/**
 * Login — a block from bowls.dev.
 * A quiet, centred sign-in: Google and GitHub, or email and password with a
 * show/hide toggle. The button shows a spinner while `onSubmit` runs and the
 * form shakes gently if it throws. Wire `onSubmit` and the provider buttons to your auth.
 */

import { motion, useAnimationControls } from "motion/react";
import { useState } from "react";

export type LoginBlockProps = {
  brand?: string;
  onSubmit?: (data: { email: string; password: string }) => Promise<unknown>;
  onProvider?: (provider: "google" | "github") => void;
};

const input =
  "h-11 w-full rounded-[10px] bg-white px-3.5 text-[14px] ring-1 ring-black/[.1] outline-none transition-shadow placeholder:text-[#86868b] focus:ring-2 focus:ring-[#0071e3]";

export function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09A6.6 6.6 0 0 1 5.49 12c0-.73.13-1.43.35-2.09V7.07H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.93l3.66-2.84Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A10.6 10.6 0 0 0 12 1 11 11 0 0 0 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z"
      />
    </svg>
  );
}

export function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-[18px]"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5A11.5 11.5 0 0 0 8.36 22.91c.58.11.79-.25.79-.56v-1.95c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

export function Spinner() {
  return (
    <span
      className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
      aria-hidden="true"
    />
  );
}

export default function LoginBlock({
  brand = "Northwind",
  onSubmit = () => new Promise((r) => setTimeout(r, 1000)),
  onProvider,
}: LoginBlockProps) {
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const shake = useAnimationControls();

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    try {
      await onSubmit({
        email: String(f.get("email")),
        password: String(f.get("password")),
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "That didn’t work. Try again.",
      );
      shake.start({ x: [0, -6, 6, -4, 4, 0], transition: { duration: 0.35 } });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="flex min-h-[720px] items-center justify-center bg-[#f5f5f7] px-5 py-16 text-[#1d1d1f] antialiased">
      <motion.div animate={shake} className="w-full max-w-[360px]">
        <span
          className="block size-9 rounded-[10px] bg-[#1d1d1f]"
          aria-hidden="true"
        />
        <h1 className="mt-6 text-[26px] leading-tight font-semibold tracking-[-0.03em]">
          Welcome back
        </h1>
        <p className="mt-1 text-[14px] text-[#6e6e73]">
          Sign in to {brand} to continue.
        </p>

        <div className="mt-7 grid grid-cols-2 gap-2.5">
          {(["google", "github"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => onProvider?.(p)}
              className="flex h-11 items-center justify-center gap-2 rounded-[10px] bg-white text-[14px] font-medium ring-1 ring-black/[.1] transition-colors hover:bg-[#fafafa]"
            >
              {p === "google" ? <GoogleIcon /> : <GitHubIcon />}
              {p === "google" ? "Google" : "GitHub"}
            </button>
          ))}
        </div>

        <div className="my-6 flex items-center gap-3 text-[12px] text-[#86868b]">
          <span className="h-px flex-1 bg-black/[.08]" /> or{" "}
          <span className="h-px flex-1 bg-black/[.08]" />
        </div>

        <form onSubmit={submit} className="space-y-3">
          <label className="block">
            <span className="mb-1.5 block text-[13px] font-medium">Email</span>
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              className={input}
            />
          </label>
          <label className="block">
            <span className="mb-1.5 flex items-center justify-between text-[13px] font-medium">
              Password
              <a
                href="#"
                className="font-normal text-[#0071e3] hover:underline"
              >
                Forgot?
              </a>
            </span>
            <span className="relative block">
              <input
                name="password"
                type={show ? "text" : "password"}
                required
                autoComplete="current-password"
                placeholder="••••••••"
                className={`${input} pr-14`}
              />
              <button
                type="button"
                onClick={() => setShow((s) => !s)}
                className="absolute inset-y-0 right-1.5 my-auto h-8 rounded-[7px] px-2 text-[12px] font-medium text-[#6e6e73] hover:bg-black/[.04]"
              >
                {show ? "Hide" : "Show"}
              </button>
            </span>
          </label>
          {error && (
            <p role="alert" className="text-[13px] text-[#d70015]">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={busy}
            className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-[10px] bg-[#1d1d1f] text-[14px] font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-80"
          >
            {busy ? <Spinner /> : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-center text-[13px] text-[#6e6e73]">
          New to {brand}?{" "}
          <a href="#" className="font-medium text-[#1d1d1f] hover:underline">
            Create an account
          </a>
        </p>
      </motion.div>
    </section>
  );
}
