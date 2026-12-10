"use client";

import { useEffect, useRef, useState } from "react";
import { DonutChart } from "./donut-chart";

export default function Demo() {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(180);

  // Fit the donut beside its legend in whatever space the preview has.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => {
      const { width, height } = el.getBoundingClientRect();
      setSize(
        Math.round(Math.max(96, Math.min(200, height - 48, width - 190))),
      );
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={box}
      className="flex h-full w-full items-center justify-center p-6 text-[#1d1d1f] dark:text-[#f5f5f7]"
    >
      <DonutChart
        size={size}
        thickness={Math.round(size * 0.15)}
        className="flex-nowrap! gap-5!"
        centerLabel="MRR"
        format={(n) => `$${(n / 1000).toFixed(1)}k`}
        data={[
          {
            label: "Enterprise",
            value: 48200,
            color: "#0a84ff",
          },
          {
            label: "Team",
            value: 26400,
            color: "#bf5af2",
          },
          {
            label: "Pro",
            value: 15800,
            color: "#ff9f0a",
          },
          { label: "Starter", value: 6100, color: "#30d158" },
        ]}
      />
    </div>
  );
}
