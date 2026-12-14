import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

function WrenchIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5 2.5-2.5Z" />
    </svg>
  );
}

// Problema real → cómo lo resuelvo.
const ITEMS = [
  {
    problem: "Tu negocio solo vende en persona o por WhatsApp",
    solution:
      "Te construyo una tienda online con catálogo, carrito y pagos en línea, para que vendas a cualquier hora y a cualquier ciudad.",
  },
  {
    problem: "Pierdes horas en tareas repetitivas",
    solution:
      "Automatizo procesos: reportes que se arman solos, hojas de cálculo que se actualizan, formularios que avisan por correo.",
  },
  {
    problem: "Tu página tiene errores o no se ve bien en el celular",
    solution:
      "Encuentro la falla y la corrijo: formularios que no envían, páginas lentas, diseños que se rompen en móvil.",
  },
  {
    problem: "Dependes de un programador para cambiar cualquier cosa",
    solution:
      "Te dejo un panel de administración para que tú mismo agregues productos, cambies precios y gestiones pedidos sin tocar código.",
  },
  {
    problem: "Tus clientes o tu equipo tienen problemas técnicos",
    solution:
      "Los atiendo con paciencia, diagnostico qué pasa y explico la solución paso a paso, como lo hice en soporte técnico.",
  },
  {
    problem: "Tienes una idea pero no sabes por dónde empezar",
    solution:
      "La convierto en una página o herramienta concreta, te muestro avances con un enlace en vivo y te explico cómo usarla.",
  },
];

export function Solutions() {
  return (
    <section id="soluciones" className="mx-auto max-w-3xl px-6 py-16 scroll-mt-24">
      <SectionHeading icon={<WrenchIcon />}>Problemas que resuelvo</SectionHeading>

      <div className="grid gap-4 sm:grid-cols-2">
        {ITEMS.map((it, i) => (
          <Reveal
            key={it.problem}
            delay={i * 0.05}
            className="rounded-2xl border border-line bg-bg2 p-5 transition-colors hover:border-line2"
          >
            <p className="text-[15px] font-semibold text-ink">{it.problem}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              <span className="font-medium text-accent">Cómo lo resuelvo: </span>
              {it.solution}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
