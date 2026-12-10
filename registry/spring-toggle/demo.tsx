"use client";

import { SpringToggle } from "./spring-toggle";

const ROWS = [
  {
    label: "Email notifications",
    hint: "Deploys, invites and billing",
    on: true,
  },
  { label: "Weekly digest", hint: "A summary every Monday", on: false },
  { label: "Two-factor authentication", hint: "Required for admins", on: true },
];

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6 text-[#1d1d1f] dark:text-[#f5f5f7]">
      <div className="w-full max-w-[360px] divide-y divide-black/[.06] rounded-2xl bg-white shadow-[0_1px_2px_rgba(0,0,0,.04),0_8px_24px_-12px_rgba(0,0,0,.18)] ring-1 ring-black/[.06] dark:divide-white/[.08] dark:bg-[#1c1c1e] dark:ring-white/[.08]">
        {ROWS.map((r) => (
          <label
            key={r.label}
            className="flex items-center justify-between gap-4 px-4 py-3"
          >
            <span>
              <span className="block text-[14px] font-medium">{r.label}</span>
              <span className="block text-[12px] text-[#86868b]">{r.hint}</span>
            </span>
            <SpringToggle label={r.label} defaultChecked={r.on} />
          </label>
        ))}
      </div>
    </div>
  );
}
