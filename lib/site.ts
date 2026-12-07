// URL pública del sitio.
// Si compras un dominio, define NEXT_PUBLIC_SITE_URL (p. ej. https://tudominio.com)
// en las variables de entorno de Vercel. Si no, se usa la URL de producción de Vercel.
function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl().replace(/\/$/, "");

export const LINKS = {
  whatsapp: "https://wa.me/573125009552",
  instagram: "https://www.instagram.com/screamdevv/",
  email: "mailto:sergiodominici.work@gmail.com",
  github: "https://github.com/SergioDominici",
};
