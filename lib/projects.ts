// ─────────────────────────────────────────────────────────────
//  PROYECTOS — para añadir uno nuevo, agrega un objeto al arreglo.
// ─────────────────────────────────────────────────────────────

export type Project = {
  slug: string;
  name: string;
  description: string;
  cover: string; // captura para la tarjeta en pantallas grandes (columna vertical)
  coverWide?: string; // captura horizontal para pantallas pequeñas (tarjeta apaisada)
  url: string;
  stack: string[]; // nombres que existen en tech-logos → badges
  cta?: string; // texto del botón (por defecto "Visitar sitio")
};

export const PROJECTS: Project[] = [
  {
    slug: "dominici-lenceria",
    name: "Dominici Lencería",
    description:
      "El problema: el negocio de mi familia necesitaba vender por internet y manejar su tienda sin depender de un programador. La solución: una tienda online completa, en producción y recibiendo pagos reales. Catálogo con buscador, filtros, tallas y colores; carrito y 4 formas de pago (tarjeta y PSE con Mercado Pago, Bre-B con QR y Addi a cuotas); cuentas de clientas con seguimiento de pedidos, favoritos y descuento en la primera compra; reseñas con foto; panel de administración; protección anti-bots y SEO local.",
    cover: "/shots/dominici-movil.webp",
    coverWide: "/shots/dominici-producto.webp",
    url: "https://www.dominicilenceria.com",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Firebase", "Mercado Pago", "Cloudinary", "Vercel"],
  },
  // 👉 Próximos proyectos: copia el bloque de arriba y cambia los datos.
];
