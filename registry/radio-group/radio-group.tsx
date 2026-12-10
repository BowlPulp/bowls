"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState, type ReactNode } from "react";

export type RadioOption = {
  value: string;
  label: ReactNode;
  /** A second, quieter line. */
  description?: ReactNode;
  /** Shown on the right, e.g. a price. */
  aside?: ReactNode;
  disabled?: boolean;
};

export type RadioGroupProps = {
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Group label, read out to screen readers and shown above the options. */
  label?: string;
  /** `list` for plain rows, `cards` for bordered option cards. */
  variant?: "list" | "cards";
  /** Colour of the selected dot. */
  color?: string;
  className?: string;
};

/**
 * Radio buttons built on real inputs, so keyboard, forms and screen readers
 * just work. The ring fills and the dot settles in when you pick one.
 */
export function RadioGroup({
  options,
  value,
  defaultValue,
  onChange,
  label,
  variant = "list",
  color = "#0071e3",
  className,
}: RadioGroupProps) {
  const name = useId();
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const cards = variant === "cards";

  return (
    <fieldset className={`m-0 min-w-0 border-0 p-0 ${className ?? ""}`}>
      {label && (
        <legend className="mb-2.5 p-0 text-[13px] font-medium">{label}</legend>
      )}
      <div className={cards ? "flex flex-col gap-2" : "flex flex-col gap-0.5"}>
        {options.map((o) => {
          const on = o.value === current;
          return (
            <label
              key={o.value}
              className={`group relative flex items-center gap-3 rounded-xl text-[14px] transition-colors ${
                o.disabled ? "cursor-not-allowed opacity-40" : "cursor-pointer"
              } ${cards ? "px-3.5 py-3 ring-1 ring-black/[.08] dark:ring-white/[.1]" : "px-1 py-1"} ${
                cards && !o.disabled
                  ? "hover:bg-black/[.02] dark:hover:bg-white/[.03]"
                  : ""
              }`}
              style={
                cards && on
                  ? {
                      boxShadow: `inset 0 0 0 1.5px ${color}`,
                      background: `color-mix(in srgb, ${color} 5%, transparent)`,
                    }
                  : undefined
              }
            >
              <input
                type="radio"
                name={name}
                value={o.value}
                checked={on}
                disabled={o.disabled}
                onChange={() => {
                  if (value === undefined) setInner(o.value);
                  onChange?.(o.value);
                }}
                className="peer sr-only"
              />
              <span
                aria-hidden
                className={`relative flex size-[18px] shrink-0 items-center justify-center rounded-full transition-[box-shadow,background-color] duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#86868b] ${
                  on
                    ? ""
                    : "bg-white shadow-[inset_0_0_0_1.5px_rgba(0,0,0,.2)] group-hover:shadow-[inset_0_0_0_1.5px_rgba(0,0,0,.35)] dark:bg-transparent dark:shadow-[inset_0_0_0_1.5px_rgba(255,255,255,.25)] dark:group-hover:shadow-[inset_0_0_0_1.5px_rgba(255,255,255,.45)]"
                }`}
                style={
                  on
                    ? {
                        background: color,
                        boxShadow: `0 1px 2px color-mix(in srgb, ${color} 40%, transparent)`,
                      }
                    : undefined
                }
              >
                <AnimatePresence>
                  {on && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 600,
                        damping: 30,
                      }}
                      className="size-[7px] rounded-full bg-white shadow-[0_1px_1px_rgba(0,0,0,.15)]"
                    />
                  )}
                </AnimatePresence>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-medium tracking-[-0.01em]">
                  {o.label}
                </span>
                {o.description && (
                  <span className="block text-[12px] text-[#86868b]">
                    {o.description}
                  </span>
                )}
              </span>
              {o.aside && (
                <span className="shrink-0 text-[13px] text-[#6e6e73] tabular-nums dark:text-[#98989d]">
                  {o.aside}
                </span>
              )}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
