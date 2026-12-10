"use client";

import { useState } from "react";
import { StarRating } from "./star-rating";

export default function Demo() {
  const [v, setV] = useState(4);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-[#0a0a0a] dark:text-[#f5f5f5]">
      <span className="text-[18px] font-semibold tracking-[-0.02em]">
        How was your bowl?
      </span>
      <StarRating value={v} onChange={setV} />
    </div>
  );
}
