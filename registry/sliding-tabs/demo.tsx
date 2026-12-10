"use client";

import { SlidingTabs } from "./sliding-tabs";

const card = (rows: [string, string][]) => (
  <div className="w-[280px] max-w-full divide-y divide-black/[.06] rounded-2xl bg-white text-left shadow-[0_1px_2px_rgba(0,0,0,.04),0_8px_24px_-12px_rgba(0,0,0,.18)] ring-1 ring-black/[.06] dark:divide-white/[.08] dark:bg-[#1c1c1e] dark:ring-white/[.08]">
    {rows.map(([k, v]) => (
      <div
        key={k}
        className="flex items-center justify-between px-4 py-2.5 text-[13px]"
      >
        <span className="text-[#6e6e73] dark:text-[#98989d]">{k}</span>
        <span className="font-medium tabular-nums">{v}</span>
      </div>
    ))}
  </div>
);

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center p-4 text-[#1d1d1f] dark:text-[#f5f5f7]">
      <SlidingTabs
        className="flex flex-col items-center"
        tabs={[
          {
            id: "overview",
            label: "Overview",
            content: card([
              ["Revenue", "$48,210"],
              ["Customers", "1,284"],
              ["Churn", "1.9%"],
            ]),
          },
          {
            id: "usage",
            label: "Usage",
            content: card([
              ["API calls", "2.4M"],
              ["Bandwidth", "318 GB"],
              ["Seats", "14 of 20"],
            ]),
          },
          {
            id: "billing",
            label: "Billing",
            content: card([
              ["Plan", "Team · yearly"],
              ["Next invoice", "Jan 4"],
              ["Amount", "$449.00"],
            ]),
          },
        ]}
      />
    </div>
  );
}
