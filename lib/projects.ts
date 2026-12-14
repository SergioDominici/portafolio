// ─────────────────────────────────────────────────────────────
//  PROYECTOS — para añadir uno nuevo, agrega un objeto al arreglo.
// ─────────────────────────────────────────────────────────────

export type Project = {
  slug: string;
  name: string;
  description: string;
  cover: string; // captura para la tarjeta (webp)
  url: string;
  stack: string[]; // nombres que existen en tech-logos → badges
  cta?: string; // texto del botón (por defecto "Visitar sitio")
};

export const PROJECTS: Project[] = [
  {
    slug: "dominici-lenceria",
    name: "Dominici Lencería",
    description:
      "El problema: el negocio de mi familia necesitaba vender por internet y manejar su tienda sin depender de un programador. La solución: construí una tienda online completa, hoy en producción y recibiendo pagos reales. Tiene catálogo con tallas y colores, carrito, pagos con Mercado Pago, cuentas de clientas, reseñas verificadas y un panel de administración para gestionar productos y pedidos sin tocar código.",
    cover: "/shots/desktop-home.webp",
    url: "https://www.dominicilenceria.com",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Firebase", "Mercado Pago"],
  },
  // 👉 Próximos proyectos: copia el bloque de arriba y cambia los datos.
];
