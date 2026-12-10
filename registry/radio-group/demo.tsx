"use client";

import { RadioGroup } from "./radio-group";

const PLANS = [
  {
    value: "starter",
    label: "Starter",
    description: "Side projects",
    aside: "Free",
  },
  {
    value: "pro",
    label: "Pro",
    description: "Everything to launch",
    aside: "$12/mo",
  },
  {
    value: "team",
    label: "Team",
    description: "Up to 10 seats",
    aside: "$29/mo",
  },
  { value: "legacy", label: "Legacy", description: "Retired", disabled: true },
];

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center px-6 py-4 text-[#1d1d1f] dark:text-[#f5f5f7]">
      <RadioGroup
        label="Plan"
        options={PLANS}
        defaultValue="pro"
        className="w-full max-w-[280px]"
      />
    </div>
  );
}
