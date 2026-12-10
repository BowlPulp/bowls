import { MagnetWeight } from "./magnet-weight";

export default function Demo() {
  return (
    <div className="@container flex h-full w-full flex-col items-center justify-center gap-4 p-6 text-center">
      <h3 className="max-w-[14ch] text-[clamp(34px,9.5cqw,104px)] leading-[1.02] tracking-[-0.04em]">
        <MagnetWeight
          text="Type that feels alive"
          minWeight={250}
          maxWeight={800}
        />
      </h3>
      <p className="font-mono text-[11px] text-[#86868b]">
        move your cursor across the words
      </p>
    </div>
  );
}
