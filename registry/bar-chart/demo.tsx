"use client";

import { BarChart } from "./bar-chart";

// Sample data for the demo.
const data = [
  { label: "Mon", value: 4, color: "#ff5c39" },
  { label: "Tue", value: 7, color: "#ffb800" },
  { label: "Wed", value: 5, color: "#22c55e" },
  { label: "Thu", value: 9, color: "#0071e3" },
  { label: "Fri", value: 6, color: "#a855f7" },
  { label: "Sat", value: 3, color: "#ec4899" },
];

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center px-8 pt-4">
      <BarChart
        title="Coffees this week (sample)"
        data={data}
        format={(v) => `${v} cups`}
      />
    </div>
  );
}
