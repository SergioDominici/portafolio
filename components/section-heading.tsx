import type { ReactNode } from "react";
import { Reveal } from "./reveal";

// Encabezado de sección: título con una línea de acento debajo.
export function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <Reveal className="mb-8">
      <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{children}</h2>
      <span className="mt-3 block h-1 w-12 rounded-full bg-accent" />
    </Reveal>
  );
}
