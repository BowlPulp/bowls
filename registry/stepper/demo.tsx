"use client";

import { useState } from "react";
import { Stepper } from "./stepper";

const STEPS = ["Bowl", "Toppings", "Delivery", "Pay"];

export default function Demo() {
  const [step, setStep] = useState(1);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-7 p-6 text-[#0a0a0a]">
      <Stepper
        className="w-full max-w-[400px]"
        steps={STEPS}
        current={step}
        onStepClick={setStep}
      />
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          className="rounded-full border border-black/15 bg-white px-4 py-2 text-sm font-semibold"
        >
          Back
        </button>
        <button
          type="button"
          onClick={() => setStep((s) => Math.min(STEPS.length, s + 1))}
          className="rounded-full bg-[#0071e3] px-5 py-2 text-sm font-semibold text-white"
        >
          {step >= STEPS.length - 1 ? "Finish" : "Next"}
        </button>
      </div>
    </div>
  );
}
