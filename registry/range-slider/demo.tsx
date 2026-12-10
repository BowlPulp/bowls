"use client";

import { useState } from "react";
import { RangeSlider } from "./range-slider";

const BARS = [
  2, 4, 7, 12, 18, 26, 31, 29, 24, 20, 17, 15, 12, 9, 7, 6, 5, 4, 3, 2, 2, 1,
];

export default function Demo() {
  const [v, setV] = useState<[number, number]>([12, 34]);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-[#0a0a0a] dark:text-[#f5f5f5]">
      <div className="w-full max-w-[360px]">
        <p className="mb-2 text-sm font-semibold">Price per bowl</p>
        <RangeSlider
          min={4}
          max={48}
          value={v}
          onChange={setV}
          format={(n) => `$${n}`}
          histogram={BARS}
          label="Price"
        />
      </div>
    </div>
  );
}
