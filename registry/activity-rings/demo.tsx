"use client";

import { ActivityRings } from "./activity-rings";

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#0b0b0f] text-white">
      <ActivityRings
        rings={[
          {
            label: "Move",
            value: 540,
            goal: 450,
            unit: "kcal",
            color: "#fa114f",
          },
          {
            label: "Exercise",
            value: 24,
            goal: 30,
            unit: "min",
            color: "#a3ff12",
          },
          { label: "Stand", value: 9, goal: 12, unit: "hr", color: "#19e3ff" },
        ]}
      />
    </div>
  );
}
