import { RollHover } from "./roll-hover";

export default function Demo() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-6 p-6">
      <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[clamp(22px,2.6vw,30px)] font-bold tracking-[-0.03em]">
        {["Work", "About", "Journal", "Contact"].map((l) => (
          <RollHover
            key={l}
            text={l}
            as="a"
            href="#"
            className="hover:text-[#0071e3]"
          />
        ))}
      </nav>
      <RollHover
        text="Get started →"
        as="button"
        className="rounded-full bg-[#0071e3] px-6 py-3 text-[15px] font-semibold text-white"
      />
    </div>
  );
}
