// Config central del sitio. Cambia NEXT_PUBLIC_SITE_URL por tu dominio final
// (en Cloudflare Pages como variable de entorno) para que sitemap, canonical y
// Open Graph apunten bien.
export const SITE = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://santiagomunoz.com").replace(/\/$/, ""),
  name: "Santiago Muñoz",
  title: "Santiago Muñoz — Estrategia, IA y desarrollo",
  description:
    "Pienso la estrategia y también la construyo: sistemas de IA, agentes, contenido a escala y desarrollo web. Casos reales de Santiago Muñoz, desde Bogotá.",
  locale: "es_CO",
  // Imagen para compartir en redes (ideal 1200×630). Reemplazable por una dedicada.
  ogImage: "/img/sistema-poster.jpg",
  author: "Santiago Muñoz",
  // WhatsApp para el botón de contacto (formato internacional sin + ni espacios).
  whatsapp: "573232900684",
  // Portafolio audiovisual (Behance).
  audiovisualUrl: "https://www.behance.net/flipa1",
  twitter: "", // @usuario si lo tienes
  keywords: [
    "Santiago Muñoz",
    "estrategia digital",
    "automatización con IA",
    "agentes de IA",
    "desarrollo web",
    "Next.js",
    "contenido con IA",
    "marketing",
    "Bogotá",
    "Colombia",
  ],
} as const;
