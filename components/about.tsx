import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

// Frase destacada dentro del texto.
function Hl({ children }: { children: React.ReactNode }) {
  return <span className="font-medium text-accent">{children}</span>;
}

export function About() {
  return (
    <section id="sobre-mi" className="mx-auto max-w-3xl px-6 py-16 scroll-mt-24">
      <SectionHeading>Sobre mí</SectionHeading>

      <div className="flex flex-col-reverse gap-8 md:flex-row md:items-start md:gap-10">
        <Reveal className="flex-1 space-y-4 text-[15px] leading-relaxed text-muted">
          <p>
            Soy Sergio, desarrollador web de Cúcuta, Colombia. Me gusta{" "}
            <Hl>entender el problema antes de escribir código</Hl> y convertir
            ideas de negocio en herramientas que de verdad se usan.
          </p>
          <p>
            Construí{" "}
            <a href="https://www.dominicilenceria.com" target="_blank" rel="noopener noreferrer" className="text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent">
              Dominici Lencería
            </a>
            , la tienda online del negocio de mi familia: está en producción,{" "}
            <Hl>recibe pagos reales con 4 métodos de pago</Hl> y la familia la
            administra sin tocar código. También trabajé en{" "}
            <Hl>soporte técnico</Hl>, resolviendo los problemas de los clientes
            de una plataforma de streaming.
          </p>
          <p>
            Estudio el <span className="text-ink">Tecnólogo en Análisis y
            Desarrollo de Software del SENA</span> y soy bachiller técnico en
            sistemas. Trabajo con Next.js, React, TypeScript y Firebase, y programo
            a diario con <Hl>Claude Code</Hl>, lo que me permite aprender y
            entregar más rápido. Estoy abierto a un{" "}
            <Hl>contrato de aprendizaje</Hl> y a proyectos para negocios.
          </p>
        </Reveal>

        <Reveal className="shrink-0 self-center md:self-start">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/sergio.webp"
            alt="Sergio Dominici"
            width={224}
            height={224}
            loading="lazy"
            className="size-44 rotate-2 rounded-2xl border border-line2 object-cover shadow-xl shadow-black/30 sm:size-52"
          />
        </Reveal>
      </div>
    </section>
  );
}
