import type { ReactNode } from "react";

export type NotFoundTerminalProps = {
  /** The missing path, shown in the request. */
  path?: string;
  host?: string;
  title?: string;
  description?: string;
  children?: ReactNode;
  className?: string;
};

/** A developer-tool 404: the request and its response, typed out in a quiet terminal. */
export function NotFoundTerminal({
  path = "/v2/projects/beta",
  host = "api.acme.dev",
  title = "Nothing lives at this address",
  description = "Check the URL, or head back to the dashboard.",
  children,
  className,
}: NotFoundTerminalProps) {
  const lines: [string, string][] = [
    ["$", `curl -I https://${host}${path}`],
    ["", "HTTP/2 404"],
    ["", "content-type: text/html"],
    ["", "x-request-id: 7f3a9c1e"],
  ];
  return (
    <section
      className={`flex flex-col items-center justify-center px-6 text-center text-[#1d1d1f] dark:text-[#f5f5f7] ${className ?? ""}`}
    >
      <style href="bowls-nf-term" precedence="default">
        {`@keyframes bowls-nf-line{from{opacity:0;transform:translateY(3px)}to{opacity:1;transform:none}}@keyframes bowls-nf-caret{50%{opacity:0}}`}
      </style>
      <div className="w-full max-w-[380px] overflow-hidden rounded-xl bg-[#0b0b0c] text-left font-mono text-[12px] leading-[1.7] text-[#d1d1d6] ring-1 ring-black/[.1] dark:ring-white/[.1]">
        <div className="flex gap-1.5 border-b border-white/[.08] px-3 py-2.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2 rounded-full bg-white/15" />
          ))}
        </div>
        <div className="px-3.5 py-3">
          {lines.map(([p, l], i) => (
            <div
              key={i}
              className="truncate opacity-0 motion-reduce:opacity-100"
              style={{
                animation: `bowls-nf-line .35s ease-out ${0.15 + i * 0.35}s forwards`,
              }}
            >
              {p ? <span className="text-[#86868b]">{p} </span> : null}
              <span
                className={l.startsWith("HTTP") ? "text-[#ff9f0a]" : undefined}
              >
                {l}
              </span>
            </div>
          ))}
          <span className="inline-block h-3.5 w-[7px] translate-y-[3px] bg-[#d1d1d6] [animation:bowls-nf-caret_1s_steps(1)_infinite]" />
        </div>
      </div>
      <h2 className="mt-6 text-[19px] font-semibold tracking-[-0.02em]">
        {title}
      </h2>
      <p className="mt-1 text-[13.5px] text-[#6e6e73] dark:text-[#98989d]">
        {description}
      </p>
      {children && (
        <div className="mt-5 flex flex-wrap justify-center gap-2.5">
          {children}
        </div>
      )}
    </section>
  );
}
