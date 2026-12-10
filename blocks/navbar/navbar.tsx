"use client";

/**
 * Floating navbar — a block from bowls.dev.
 * Full width at the top of the page; once you scroll it tucks into a floating
 * pill. On phones the links fold into a menu. Edit LINKS and the logo.
 */

import { PillNavbar, type NavLink } from "@/components/bowls/pill-navbar";

export const LINKS: NavLink[] = [
  { label: "Product", href: "#product" },
  { label: "Customers", href: "#customers" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "#docs" },
];

export type NavbarBlockProps = { brand?: string; links?: NavLink[]; cta?: string; ctaHref?: string };

export default function NavbarBlock({ brand = "Ladle", links = LINKS, cta = "Start free", ctaHref = "#signup" }: NavbarBlockProps) {
  return (
    <div className="sticky top-0 z-30 px-3">
      <PillNavbar
        logo={
          <span className="flex items-center gap-2 text-[17px] font-bold tracking-[-0.03em]">
            <span className="size-5 rounded-full border-[5px] border-current" /> {brand}
          </span>
        }
        links={links}
        action={
          <a href={ctaHref} className="rounded-full bg-[#0a0a0a] px-4 py-2 text-sm font-semibold whitespace-nowrap text-white">
            {cta}
          </a>
        }
      />
    </div>
  );
}
