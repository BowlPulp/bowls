"use client";

import { BorderBeamButton } from "./border-beam-button";

export default function Demo() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#05050a]">
      <BorderBeamButton>
        <span aria-hidden="true">✦</span> Get bowls Pro
      </BorderBeamButton>
    </div>
  );
}
