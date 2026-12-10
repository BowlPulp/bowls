import { OrbitLoader } from "./orbit-loader";

export default function Demo() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5 text-[#0a0a0a] dark:text-[#f5f5f5]">
      <OrbitLoader size={150} color="#0071e3" />
      <span className="font-mono text-[11px] tracking-[.08em] uppercase opacity-50">
        fetching your bowl…
      </span>
    </div>
  );
}
