import { FadeGrid } from "./fade-grid";

export default function Demo() {
  return (
    <FadeGrid className="h-full w-full">
      <div className="@container flex h-full flex-col items-center justify-center px-6 text-center">
        <span className="rounded-full bg-black/[.04] px-3 py-1 text-[12px] font-medium text-[#6e6e73] ring-1 ring-black/[.08] dark:bg-white/[.06] dark:text-[#d1d1d6] dark:ring-white/[.1] backdrop-blur">
          New · v4.2
        </span>
        <h3 className="mt-4 max-w-[16ch] text-[clamp(26px,7cqw,64px)] leading-[1.02] font-semibold tracking-[-0.04em] text-[#1d1d1f] dark:text-[#f5f5f7]">
          Build on a solid grid
        </h3>
        <p className="mt-3 max-w-[40ch] text-[clamp(13px,1.6cqw,16px)] leading-relaxed text-[#6e6e73] dark:text-[#98989d]">
          Quiet structure behind your hero, fading out before it gets in the
          way.
        </p>
      </div>
    </FadeGrid>
  );
}
