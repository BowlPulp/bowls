"use client";

import { useState, type ReactNode } from "react";

export type NotFoundLink = { label: string; href: string; hint?: string };

export type NotFoundSearchProps = {
  title?: string;
  description?: string;
  /** A few popular places to go instead. */
  links?: NotFoundLink[];
  placeholder?: string;
  onSearch?: (query: string) => void;
  /** Extra content under the list. */
  children?: ReactNode;
  className?: string;
};

const DEFAULT_LINKS: NotFoundLink[] = [
  { label: "Dashboard", href: "/", hint: "Overview" },
  { label: "Billing", href: "/billing", hint: "Plans & invoices" },
  { label: "API reference", href: "/docs/api", hint: "Docs" },
];

/** A helpful 404: a search field and a short list of popular pages, nothing else. */
export function NotFoundSearch({
  title = "Page not found",
  description = "Search for it, or pick up from one of these.",
  links = DEFAULT_LINKS,
  placeholder = "Search pages, settings, docs…",
  onSearch,
  children,
  className,
}: NotFoundSearchProps) {
  const [q, setQ] = useState("");
  return (
    <section
      className={`flex flex-col items-center justify-center px-6 text-[#1d1d1f] dark:text-[#f5f5f7] ${className ?? ""}`}
    >
      <div className="w-full max-w-[360px]">
        <p className="font-mono text-[11px] tracking-[.12em] text-[#86868b]">
          ERROR 404
        </p>
        <h2 className="mt-2 text-[24px] leading-tight font-semibold tracking-[-0.03em]">
          {title}
        </h2>
        <p className="mt-1 text-[13.5px] text-[#6e6e73] dark:text-[#98989d]">
          {description}
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSearch?.(q);
          }}
          className="mt-5 flex h-10 items-center gap-2 rounded-[11px] bg-white px-3 ring-1 ring-black/[.08] focus-within:ring-2 focus-within:ring-[#0071e3] dark:bg-[#1c1c1e] dark:ring-white/[.1]"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-4 shrink-0 text-[#86868b]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={placeholder}
            aria-label="Search"
            className="min-w-0 flex-1 bg-transparent text-[13.5px] outline-none placeholder:text-[#86868b]"
          />
          <kbd className="rounded-md bg-black/[.05] px-1.5 py-0.5 font-sans text-[11px] text-[#86868b] dark:bg-white/[.08]">
            ↵
          </kbd>
        </form>
        <ul className="mt-4 divide-y divide-black/[.06] dark:divide-white/[.08]">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group flex items-center justify-between py-2.5 text-[13.5px]"
              >
                <span className="font-medium">{l.label}</span>
                <span className="flex items-center gap-2 text-[12px] text-[#86868b]">
                  {l.hint}
                  <span className="transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        {children}
      </div>
    </section>
  );
}
