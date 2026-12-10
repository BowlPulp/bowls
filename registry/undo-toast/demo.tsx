"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { UndoToast } from "./undo-toast";

const FILES = ["hero.tsx", "pricing.tsx", "footer.tsx", "notes.md"];

export default function Demo() {
  const [files, setFiles] = useState(FILES);
  const [pending, setPending] = useState<{
    name: string;
    index: number;
    at: number;
  } | null>(null);

  const remove = (name: string) => {
    setFiles((f) => f.filter((x) => x !== name));
    setPending({ name, index: files.indexOf(name), at: Date.now() });
  };
  // Delete one file on load, so the toast is on screen straight away.
  useEffect(() => {
    const t = setTimeout(() => {
      setFiles((f) => f.filter((x) => x !== "notes.md"));
      setPending({
        name: "notes.md",
        index: FILES.indexOf("notes.md"),
        at: Date.now(),
      });
    }, 700);
    return () => clearTimeout(t);
  }, []);
  const undo = () => {
    if (!pending) return;
    setFiles((f) => {
      const next = [...f];
      next.splice(pending.index, 0, pending.name);
      return next;
    });
    setPending(null);
  };

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center px-4 pb-14">
      <ul className="w-full max-w-[260px] space-y-1.5 py-px">
        <AnimatePresence initial={false}>
          {files.map((f) => (
            <motion.li
              key={f}
              layout
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0, x: -30 }}
              className="overflow-hidden"
            >
              <div className="flex items-center justify-between rounded-[8px] border border-black/[.1] bg-white px-3 py-2 font-mono text-[12px] dark:border-white/[.12] dark:bg-[#1c1c1e]">
                <span className="flex items-center gap-2">
                  <svg
                    viewBox="0 0 16 16"
                    className="size-3.5 text-[#86868b]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    aria-hidden
                  >
                    <path d="M4 1.75h5l3 3v9.5H4z" strokeLinejoin="round" />
                    <path d="M9 1.75v3h3" strokeLinejoin="round" />
                  </svg>
                  {f}
                </span>
                <button
                  type="button"
                  onClick={() => remove(f)}
                  aria-label={`Delete ${f}`}
                  className="rounded-md px-1.5 text-[#999] hover:text-[#ff5c39]"
                >
                  ✕
                </button>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
        {files.length === 0 && (
          <li className="text-center text-[12px] text-[#888]">
            <button
              type="button"
              className="underline"
              onClick={() => setFiles(FILES)}
            >
              Bring them back
            </button>
          </li>
        )}
      </ul>
      <UndoToast
        className="absolute inset-x-0 bottom-5"
        message={pending ? `Deleted ${pending.name}` : null}
        id={pending?.at}
        onUndo={undo}
        onExpire={() => setPending(null)}
      />
    </div>
  );
}
