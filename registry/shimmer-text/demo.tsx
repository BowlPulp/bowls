import { ShimmerText } from "./shimmer-text";

export default function Demo() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5 p-6 text-center">
      <h3 className="text-[clamp(30px,4vw,46px)] leading-[0.95] font-bold tracking-[-0.045em]">
        <ShimmerText colors={["#0071e3", "#9cc8ff"]}>
          Serving fresh UI
        </ShimmerText>
      </h3>
      <p className="flex items-center gap-2 rounded-full border border-current/10 bg-current/[.04] px-3.5 py-1.5 text-[13px] font-medium">
        <span className="size-2 animate-pulse rounded-full bg-[#0071e3]" />
        <ShimmerText
          duration={1.6}
          colors={["#0071e3", "#9cc8ff"]}
        >
          Thinking about your layout…
        </ShimmerText>
      </p>
    </div>
  );
}
