"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useRef, useState } from "react";

export type TagInputProps = {
  value: string[];
  onChange: (tags: string[]) => void;
  /** Offered as you type. */
  suggestions?: string[];
  placeholder?: string;
  /** Most tags allowed. */
  max?: number;
  label?: string;
  /** Tag colour. */
  color?: string;
  className?: string;
};

/**
 * Type and press Enter or comma to turn words into chips. Backspace on an
 * empty field nudges the last chip, a second press removes it. Duplicates
 * shake instead of being added twice.
 */
export function TagInput({
  value,
  onChange,
  suggestions = [],
  placeholder = "Add a tag…",
  max = 8,
  label = "Tags",
  color = "#0071e3",
  className,
}: TagInputProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [text, setText] = useState("");
  const [armed, setArmed] = useState(false);
  const [shake, setShake] = useState<string | null>(null);

  const add = (raw: string) => {
    const tag = raw.trim().replace(/,$/, "");
    if (!tag) return;
    const dupe = value.find((t) => t.toLowerCase() === tag.toLowerCase());
    if (dupe) {
      setShake(dupe);
      setTimeout(() => setShake(null), 400);
    } else if (value.length < max) onChange([...value, tag]);
    setText("");
  };

  const hints = text
    ? suggestions
        .filter(
          (s) =>
            s.toLowerCase().startsWith(text.toLowerCase()) &&
            !value.includes(s),
        )
        .slice(0, 4)
    : [];

  return (
    <div className={className}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div
        onClick={() => input.current?.focus()}
        className="flex min-h-12 flex-wrap items-center gap-1.5 rounded-2xl border-[1.5px] border-current/20 bg-white/60 p-2 transition-colors focus-within:border-current/70 dark:bg-white/5"
      >
        <AnimatePresence initial={false}>
          {value.map((t, i) => (
            <motion.span
              key={t}
              layout
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{
                scale: 1,
                opacity: 1,
                x: shake === t ? [0, -5, 5, -3, 3, 0] : 0,
              }}
              exit={{ scale: 0.6, opacity: 0, transition: { duration: 0.15 } }}
              transition={{ type: "spring", stiffness: 500, damping: 28 }}
              className={`flex items-center gap-1 rounded-full py-1 pr-1 pl-3 text-sm font-medium ${
                armed && i === value.length - 1 ? "bg-[#ff3b30] text-white" : ""
              }`}
              style={
                armed && i === value.length - 1
                  ? undefined
                  : {
                      color,
                      background: `color-mix(in srgb, ${color} 14%, transparent)`,
                    }
              }
            >
              <span
                className={
                  armed && i === value.length - 1 ? "" : "text-inherit"
                }
              >
                {t}
              </span>
              <button
                type="button"
                aria-label={`Remove ${t}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onChange(value.filter((x) => x !== t));
                }}
                className="flex size-5 items-center justify-center rounded-full text-xs opacity-60 hover:bg-black/10 hover:opacity-100"
              >
                ✕
              </button>
            </motion.span>
          ))}
        </AnimatePresence>
        <input
          ref={input}
          id={id}
          value={text}
          onChange={(e) => {
            setArmed(false);
            const v = e.target.value;
            if (v.endsWith(",")) add(v);
            else setText(v);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add(
                hints[0] &&
                  text.length > 0 &&
                  e.shiftKey === false &&
                  hints[0].toLowerCase() === text.toLowerCase()
                  ? hints[0]
                  : text,
              );
            } else if (e.key === "Tab" && hints[0]) {
              e.preventDefault();
              add(hints[0]);
            } else if (e.key === "Backspace" && !text && value.length) {
              if (armed) {
                onChange(value.slice(0, -1));
                setArmed(false);
              } else setArmed(true);
            }
          }}
          onBlur={() => setArmed(false)}
          placeholder={value.length >= max ? "That’s plenty" : placeholder}
          disabled={value.length >= max}
          className="min-w-[90px] flex-1 bg-transparent px-1.5 py-1 text-[15px] outline-none placeholder:opacity-45"
        />
      </div>
      {hints.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1.5 text-xs">
          <span className="py-1 opacity-50">Tab:</span>
          {hints.map((h) => (
            <button
              key={h}
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => add(h)}
              className="rounded-full border border-current/20 px-2.5 py-1 hover:bg-current/10"
            >
              {h}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
