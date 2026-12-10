"use client";

import { motion } from "motion/react";
import { useState } from "react";

export type SpringToggleProps = {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label: string;
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  /** Track colour when on. */
  color?: string;
};

const SIZES = {
  sm: { w: 36, h: 22 },
  md: { w: 44, h: 26 },
  lg: { w: 51, h: 31 },
};

/** An iOS-style switch: the knob glides across and stretches a touch while you press it. */
export function SpringToggle({
  checked,
  defaultChecked = false,
  onCheckedChange,
  label,
  size = "md",
  disabled,
  color = "#0071e3",
}: SpringToggleProps) {
  const [inner, setInner] = useState(defaultChecked);
  const [pressed, setPressed] = useState(false);
  const on = checked ?? inner;
  const { w, h } = SIZES[size];
  const pad = 2;
  const knob = h - pad * 2;

  const toggle = () => {
    const next = !on;
    if (checked === undefined) setInner(next);
    onCheckedChange?.(next);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      disabled={disabled}
      onClick={toggle}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      style={{
        width: w,
        height: h,
        padding: pad,
        background: on ? color : undefined,
      }}
      className={`flex shrink-0 rounded-full transition-colors duration-200 ease-out outline-offset-2 focus-visible:outline-2 focus-visible:outline-[#0071e3] disabled:opacity-40 ${
        on ? "justify-end" : "justify-start bg-[#e9e9eb] dark:bg-[#39393d]"
      }`}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 36 }}
        animate={{ width: pressed && !disabled ? knob * 1.2 : knob }}
        style={{ height: knob }}
        className="block rounded-full bg-white shadow-[0_2px_4px_rgba(0,0,0,.18),0_0_0_.5px_rgba(0,0,0,.04)]"
      />
    </button>
  );
}
