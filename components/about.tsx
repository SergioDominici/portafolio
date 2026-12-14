import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

function UserIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M20 21a8 8 0 0 0-16 0" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export function About() {
  return (
    <section id="sobre-mi" className="mx-auto max-w-3xl px-6 py-16 scroll-mt-24">
      <SectionHeading icon={<UserIcon />}>Sobre mí</SectionHeading>

      <Reveal className="space-y-4 text-[15px] leading-relaxed text-muted">
        <p>
          Soy Sergio, desarrollador web de{" "}
          <span className="text-ink">Cúcuta, Colombia</span>. Me apasiona convertir
          ideas de negocio en productos digitales que se ven bien y, sobre todo,
          que venden.
        </p>
        <p>
          Trabajo con <span className="text-ink">Next.js, React, TypeScript y
          Firebase</span>, y cuido cada detalle: que la página cargue rápido, se
          sienta fluida y proteja los datos de tus clientes.
        </p>
        <p>
          Construí{" "}
          <a href="https://www.dominicilenceria.com" target="_blank" rel="noopener noreferrer" className="text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent">
            Dominici Lencería
          </a>
          , la tienda online del negocio de mi familia, que está en producción
          y recibe pagos reales. También trabajé en soporte técnico, resolviendo
          los problemas de los clientes de una plataforma de streaming.
        </p>
        <p>
          Estudio el <span className="text-ink">Tecnólogo en Análisis y Desarrollo
          de Software del SENA</span> y soy bachiller técnico en sistemas. Programo
          a diario con herramientas de inteligencia artificial, aprendo rápido y
          me gusta entender el problema antes de escribir código. Estoy abierto a
          un <span className="text-ink">contrato de aprendizaje</span> y a proyectos
          para negocios.
        </p>
      </Reveal>
    </section>
  );
}
