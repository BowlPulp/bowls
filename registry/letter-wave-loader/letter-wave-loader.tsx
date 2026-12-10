"use client";

export type LetterWaveLoaderProps = {
  /** The word to animate, e.g. your brand name. */
  text?: string;
  /** Seconds for one wave to pass through the word. */
  duration?: number;
  className?: string;
};

/**
 * A quiet loader: a soft wave passes through your brand name, lifting
 * each letter and bringing it into focus in turn. Inherits the text colour and size.
 */
export function LetterWaveLoader({ text = "bowls", duration = 1.6, className }: LetterWaveLoaderProps) {
  const letters = Array.from(text);
  return (
    <span role="status" aria-label={`Loading ${text}`} className={className} style={{ display: "inline-flex" }}>
      <style href="bowls-letter-wave" precedence="default">{`
        @keyframes bowls-letter-wave {
          0%, 60%, 100% { transform: translateY(0); opacity: .28; filter: blur(1.5px) }
          25% { transform: translateY(-0.22em); opacity: 1; filter: blur(0) }
        }
        @media (prefers-reduced-motion: reduce) { .bowls-letter { animation: none !important; opacity: 1 !important; filter: none !important } }
      `}</style>
      {letters.map((ch, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="bowls-letter"
          style={{
            display: "inline-block",
            whiteSpace: "pre",
            animation: `bowls-letter-wave ${duration}s ease-in-out ${(i / letters.length) * duration * 0.6}s infinite`,
          }}
        >
          {ch}
        </span>
      ))}
    </span>
  );
}
