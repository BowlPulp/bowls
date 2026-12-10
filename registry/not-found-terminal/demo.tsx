"use client";

import { NotFoundTerminal } from "./not-found-terminal";
import { Fit } from "./fit";

export default function Demo() {
  return (
    <Fit>
      <NotFoundTerminal>
        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          className="inline-flex h-9 items-center rounded-[10px] bg-[#0071e3] px-3.5 text-[13px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,.2)]"
        >
          Open dashboard
        </a>
        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          className="inline-flex h-9 items-center rounded-[10px] px-3.5 text-[13px] font-medium ring-1 ring-black/[.1] hover:bg-black/[.04] dark:ring-white/[.14] dark:hover:bg-white/[.06]"
        >
          Read the docs
        </a>
      </NotFoundTerminal>
    </Fit>
  );
}
