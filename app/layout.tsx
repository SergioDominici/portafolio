import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { SmoothScroll } from "@/components/smooth-scroll";
import { LINKS, SITE_URL } from "@/lib/site";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const TITLE = "Sergio Dominici — Desarrollador Web en Cúcuta";
const DESCRIPTION =
  "Desarrollador web y aprendiz SENA de Análisis y Desarrollo de Software en Cúcuta, Colombia. Resuelvo problemas con tecnología: tiendas online, automatizaciones y soporte técnico. Creador de la tienda online Dominici Lencería.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["desarrollador web", "tienda online", "e-commerce", "Cúcuta", "Colombia", "Next.js", "React"],
  authors: [{ name: "Sergio Dominici", url: LINKS.github }],
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: "Tiendas online y páginas web rápidas, seguras y pensadas para vender.",
    url: "/",
    siteName: "Sergio Dominici",
    type: "website",
    locale: "es_CO",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: "Tiendas online y páginas web rápidas, seguras y pensadas para vender.",
  },
  robots: { index: true, follow: true },
};

// Datos estructurados para que Google entienda quién eres.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sergio Dominici",
  jobTitle: "Desarrollador Web",
  url: SITE_URL,
  address: { "@type": "PostalAddress", addressLocality: "Cúcuta", addressCountry: "CO" },
  sameAs: [LINKS.github, LINKS.instagram],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08080a" },
    { media: "(prefers-color-scheme: light)", color: "#f7f7f5" },
  ],
};

const themeScript = `try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t;}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
