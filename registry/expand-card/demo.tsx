"use client";

import { ExpandCards } from "./expand-card";

export default function Demo() {
  return (
    <ExpandCards
      className="h-full w-full rounded-[inherit]"
      items={[
        {
          id: "broth",
          title: "Broth",
          subtitle: "12 hours",
          cover: "linear-gradient(160deg,#ff8a5c,#e63946)",
          body: (
            <>
              <p>
                Bones, kombu and patience. Simmered overnight until it turns
                glossy and coats a spoon.
              </p>
              <p className="mt-2 opacity-80">
                Serve hot, with the noodles added last.
              </p>
            </>
          ),
        },
        {
          id: "greens",
          title: "Greens",
          subtitle: "crisp & fast",
          cover: "linear-gradient(160deg,#52e5a0,#0f9d6c)",
          ink: "#06281b",
          body: (
            <p>
              Blanch for thirty seconds, shock in ice water, and they stay
              bright for the whole meal.
            </p>
          ),
        },
        {
          id: "topping",
          title: "Topping",
          subtitle: "the finish",
          cover: "linear-gradient(160deg,#9b8cff,#5b3cc4)",
          body: (
            <p>
              Soft egg, chilli oil, sesame and spring onion. Add whatever makes
              the bowl yours.
            </p>
          ),
        },
      ]}
    />
  );
}
