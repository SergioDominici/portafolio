# Portafolio — Sergio Dominici

Portafolio personal de desarrollador web, hecho con Next.js, React, TypeScript, Tailwind CSS y Framer Motion.

## Correr en local

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Dónde se edita cada cosa

| Qué | Archivo |
| --- | --- |
| Links de contacto (WhatsApp, correo, GitHub, Instagram) | `lib/site.ts` |
| Proyectos | `lib/projects.ts` (las capturas van en `public/shots/`) |
| Experiencia | `components/experience.tsx` |
| Texto "Sobre mí" | `components/about.tsx` |
| Título y descripción para Google | `app/layout.tsx` |
| Imagen al compartir el link | `app/opengraph-image.tsx` |

## Dominio

Por defecto la URL del sitio se toma de Vercel. Si conectas un dominio propio, agrega la variable de entorno `NEXT_PUBLIC_SITE_URL` (por ejemplo `https://tudominio.com`) en Vercel y vuelve a desplegar.

## Capturas de proyectos

- `node scripts/shots.mjs` toma capturas con Playwright.
- `node scripts/optimize.mjs` las convierte a webp.
