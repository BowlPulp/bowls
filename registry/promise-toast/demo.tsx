"use client";

import { PromiseToast, usePromiseToast } from "./promise-toast";

const deploy = (ms: number, fail = false) =>
  new Promise<string>((ok, no) =>
    setTimeout(
      () =>
        fail ? no(new Error("Type error in checkout.tsx")) : ok("acme-web"),
      ms,
    ),
  );

const btn =
  "h-10 rounded-xl px-4 text-[13px] font-medium tracking-[-0.01em] transition-[filter,transform] hover:brightness-[1.06] active:scale-[.97]";

export default function Demo() {
  const { state, toast } = usePromiseToast();
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-3 px-4 text-[#1d1d1f] dark:text-[#f5f5f7]">
      <PromiseToast state={state} className="absolute inset-x-0 top-6" />
      <div className="flex flex-wrap justify-center gap-2">
        <button
          type="button"
          className={`${btn} bg-[#0071e3] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.2),0_1px_2px_rgba(0,0,0,.12)]`}
          onClick={() =>
            toast(deploy(1800), {
              loading: "Deploying to production…",
              success: (app) => `${app} is live · 1.8s`,
              error: "Deploy failed",
            }).catch(() => {})
          }
        >
          Deploy
        </button>
        <button
          type="button"
          className={`${btn} bg-black/[.05] dark:bg-white/[.08]`}
          onClick={() =>
            toast(deploy(1500, true), {
              loading: "Running checks…",
              success: "All checks passed",
              error: (e) => (e as Error).message,
            }).catch(() => {})
          }
        >
          Run failing build
        </button>
      </div>
    </div>
  );
}
