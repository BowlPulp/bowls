/**
 * Footer (columns) — a block from bowls.dev.
 * An Apple-style directory: small grey column headings, tight link lists, a
 * hairline, then fine print with legal links and a region switch.
 */

export const FOOTER_COLUMNS: { title: string; links: string[] }[] = [
  {
    title: "Product",
    links: ["Overview", "Features", "Integrations", "Pricing", "Changelog"],
  },
  {
    title: "Solutions",
    links: ["Startups", "Enterprise", "Agencies", "Education"],
  },
  {
    title: "Developers",
    links: ["Documentation", "API reference", "SDKs", "Status"],
  },
  { title: "Company", links: ["About", "Customers", "Careers", "Press kit"] },
  {
    title: "Support",
    links: ["Help centre", "Contact sales", "Community", "Security"],
  },
];

export type FooterColumnsProps = {
  brand?: string;
  columns?: typeof FOOTER_COLUMNS;
};

export default function FooterColumns({
  brand = "Northwind",
  columns = FOOTER_COLUMNS,
}: FooterColumnsProps) {
  return (
    <footer className="bg-[#f5f5f7] px-5 pt-14 pb-8 text-[12.5px] text-[#1d1d1f] antialiased">
      <div className="mx-auto max-w-[1120px]">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-3 lg:grid-cols-5">
          {columns.map((c) => (
            <div key={c.title}>
              <p className="font-semibold">{c.title}</p>
              <ul className="mt-3 space-y-2">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-[#6e6e73] transition-colors hover:text-[#1d1d1f] hover:underline"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-12 border-t border-black/[.1] pt-4 text-[#86868b]">
          More ways to buy: talk to our team or find a partner near you.
        </p>
        <div className="mt-3 flex flex-col gap-3 text-[#86868b] md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>
              Copyright © {new Date().getFullYear()} {brand} Inc. All rights
              reserved.
            </span>
            {["Privacy Policy", "Terms of Use", "Cookies", "Sitemap"].map(
              (l, i) => (
                <a
                  key={l}
                  href="#"
                  className={`hover:text-[#1d1d1f] ${i ? "md:border-l md:border-black/15 md:pl-4" : ""}`}
                >
                  {l}
                </a>
              ),
            )}
          </div>
          <button
            type="button"
            className="self-start text-[#1d1d1f] hover:underline md:self-auto"
          >
            United States
          </button>
        </div>
      </div>
    </footer>
  );
}
