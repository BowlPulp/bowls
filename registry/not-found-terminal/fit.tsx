"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Demo helper: lays the content out at a fixed design width, then scales it
 * down (never up) so it always fits the preview, from a small grid tile to the
 * full stage. Not part of the component itself.
 */
export function Fit({
  children,
  width = 460,
}: {
  children: ReactNode;
  width?: number;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const fit = () =>
      setScale(
        Math.min(
          1,
          (o.clientWidth - 24) / i.offsetWidth,
          (o.clientHeight - 24) / i.offsetHeight,
        ),
      );
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(o);
    ro.observe(i);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={outer}
      className="flex size-full items-center justify-center overflow-hidden"
    >
      <div
        ref={inner}
        className="shrink-0 py-2"
        style={{ width, transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}
