"use client";

import { SpiceSlider } from "./spice-slider";

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center px-8">
      <SpiceSlider label="Spice level" defaultValue={62} />
    </div>
  );
}
