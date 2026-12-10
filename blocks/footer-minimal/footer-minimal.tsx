/**
 * Footer (minimal) — a block from bowls.dev.
 * One quiet row: logo, a few links and the copyright. Stacks on phones.
 */

export type FooterMinimalProps = { brand?: string; links?: string[] };

export default function FooterMinimal({
  brand = "Northwind",
  links = ["Product", "Pricing", "Docs", "Changelog", "Privacy", "Terms"],
}: FooterMinimalProps) {
  return (
    <footer className="border-t border-black/[.08] bg-white px-5 py-8 text-[#1d1d1f] antialiased">
      <div className="mx-auto flex max-w-[1120px] flex-col items-center gap-5 text-[13px] md:flex-row md:justify-between">
        <span className="flex items-center gap-2 text-[15px] font-semibold tracking-[-0.02em]">
          <span className="size-5 rounded-[6px] bg-[#1d1d1f]" /> {brand}
        </span>
        <nav
          aria-label="Footer"
          className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[#6e6e73]"
        >
          {links.map((l) => (
            <a
              key={l}
              href="#"
              className="transition-colors hover:text-[#1d1d1f]"
            >
              {l}
            </a>
          ))}
        </nav>
        <span className="text-[#86868b]">
          © {new Date().getFullYear()} {brand}
        </span>
      </div>
    </footer>
  );
}
