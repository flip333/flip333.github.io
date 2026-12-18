import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export estático -> se despliega como sitio estático en Cloudflare Pages (free).
  output: "export",
  // En export no hay optimizador de imágenes en servidor.
  images: { unoptimized: true },
  // URLs tipo /ruta/ -> /ruta/index.html (más compatible con hosts estáticos).
  trailingSlash: true,
  // No publicar source maps en producción.
  productionBrowserSourceMaps: false,
  reactStrictMode: false,
  // Nota: cacheComponents/partialPrefetching requieren runtime Node y no son
  // compatibles con el export estático; el sitio no usa `use cache`, así que se omiten.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
