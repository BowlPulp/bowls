"use client";

import { BreadcrumbTrail } from "./breadcrumb-trail";

export default function Demo() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-6 p-6 text-[#0a0a0a] dark:text-[#f5f5f5]">
      <BreadcrumbTrail
        items={[
          { label: "Home", href: "#home" },
          { label: "Kitchen", href: "#kitchen" },
          { label: "Recipes", href: "#recipes" },
          { label: "Asian", href: "#asian" },
          { label: "Noodles", href: "#noodles" },
          { label: "Ramen", href: "#ramen" },
          { label: "Tonkotsu", href: "#tonkotsu" },
        ]}
      />
      <span className="font-mono text-[11px] opacity-50">
        click … to see the folded levels
      </span>
    </div>
  );
}
