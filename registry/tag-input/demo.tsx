"use client";

import { useState } from "react";
import { TagInput } from "./tag-input";

export default function Demo() {
  const [tags, setTags] = useState(["react", "motion"]);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-[#0a0a0a] dark:text-[#f5f5f5]">
      <TagInput
        className="w-full max-w-[340px]"
        value={tags}
        onChange={setTags}
        suggestions={[
          "tailwind",
          "typescript",
          "next.js",
          "animation",
          "accessibility",
          "dark mode",
        ]}
        placeholder="Add a tag, press Enter…"
      />
      <span className="font-mono text-[11px] opacity-50">
        backspace twice to remove · tab to accept a hint
      </span>
    </div>
  );
}
