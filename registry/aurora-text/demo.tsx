import { AuroraText } from "./aurora-text";

export default function Demo() {
  return (
    <div className="@container flex h-full w-full items-center justify-center p-6 text-center">
      <h3 className="text-[clamp(40px,12.5cqw,128px)] leading-[0.98] font-semibold tracking-[-0.045em] text-white dark:text-black">
        Good UI,
        <br />
        <AuroraText>in full colour.</AuroraText>
      </h3>
    </div>
  );
}
