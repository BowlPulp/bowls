export type OrbitLoaderProps = {
  /** Diameter in px. */
  size?: number;
  /** Planets, trails and the glowing core. */
  color?: string;
  /** Orbit lines. */
  track?: string;
  label?: string;
};

const ORBITS = [
  { r: 0.47, speed: 5.6, planet: 0.06, trail: 110, reverse: false },
  { r: 0.33, speed: 3.4, planet: 0.045, trail: 140, reverse: true },
  { r: 0.2, speed: 2.1, planet: 0.034, trail: 170, reverse: false },
];

/**
 * A calm, planetary loading state: three orbits at their own pace, each planet
 * trailing a fading comet tail, around a softly breathing core.
 * Colours default to the text colour, so it follows light / dark mode.
 */
export function OrbitLoader({
  size = 140,
  color = "currentColor",
  track = "currentColor",
  label = "Loading",
}: OrbitLoaderProps) {
  const core = Math.round(size * 0.11);
  return (
    <span
      role="status"
      aria-label={label}
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <style>{`
        @keyframes bowls-orbit-spin { to { transform: rotate(360deg); } }
        @keyframes bowls-orbit-breathe { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.18); } }
        @media (prefers-reduced-motion: reduce) { [data-orbit] { animation: none !important; } }
      `}</style>

      {ORBITS.map((o, i) => {
        const d = Math.round(size * o.r * 2);
        const p = Math.max(3, Math.round(size * o.planet));
        // Comet tail: a conic gradient that fades in toward the planet, cut down to a thin ring.
        const from = o.reverse ? 0 : 360 - o.trail;
        const tail = o.reverse
          ? `conic-gradient(${color} 0deg, transparent ${o.trail}deg 360deg)`
          : `conic-gradient(transparent 0deg ${from}deg, ${color} 360deg)`;
        return (
          <span
            key={i}
            aria-hidden
            className="absolute rounded-full"
            style={{
              width: d,
              height: d,
              border: `1px solid color-mix(in srgb, ${track} 18%, transparent)`,
            }}
          >
            <span
              data-orbit
              className="absolute -inset-px rounded-full"
              style={{
                animation: `bowls-orbit-spin ${o.speed}s linear infinite${o.reverse ? " reverse" : ""}`,
              }}
            >
              <span
                className="absolute inset-0 rounded-full opacity-60"
                style={{
                  background: tail,
                  WebkitMask:
                    "radial-gradient(farthest-side, transparent calc(100% - 1.5px), #000 calc(100% - 1.5px))",
                  mask: "radial-gradient(farthest-side, transparent calc(100% - 1.5px), #000 calc(100% - 1.5px))",
                }}
              />
              <span
                className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  width: p,
                  height: p,
                  background: color,
                }}
              />
            </span>
          </span>
        );
      })}
      <span
        data-orbit
        aria-hidden
        className="relative rounded-full"
        style={{
          width: core,
          height: core,
          background: color,
          animation: "bowls-orbit-breathe 2.8s ease-in-out infinite",
        }}
      />
    </span>
  );
}
