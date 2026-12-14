import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";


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
      <SectionHeading>Problemas que resuelvo</SectionHeading>

      <div className="divide-y divide-line border-y border-line">
        {ITEMS.map((it, i) => (
          <Reveal
            key={it.problem}
            delay={i * 0.04}
            className="py-5 md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8"
          >
            <p className="font-semibold leading-snug text-ink">{it.problem}</p>
            <p className="mt-1.5 text-[15px] leading-relaxed text-muted md:mt-0">
              {it.solution}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
