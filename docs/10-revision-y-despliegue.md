# Revisión de optimización, SEO, ciberseguridad, animaciones y seguimiento + plan de despliegue

Fecha: 2026-12-18 · Proyecto: portafolio-web (Next.js 16, App Router, export estático)

---

## 0. Diagnóstico base

- Sitio de **una sola página** (`/`), sin API routes, sin server actions, sin lógica
  dinámica de servidor → **100% exportable como estático** (`output: 'export'`).
- Esto habilita el despliegue más simple y gratuito: **Cloudflare Pages (capa free)**
  sirviendo HTML/CSS/JS estáticos.
- Todos los componentes 3D pesados (`busto-scene`, `world-3d`, `experience`, `mano-scene`)
  se cargan con `dynamic(..., { ssr: false })` y Three.js sólo toca `window` dentro de
  `useEffect` → el prerender del build no se rompe.

---

## 1. SEO e indexación — hallazgos

| # | Hallazgo | Severidad | Estado |
|---|----------|-----------|--------|
| 1.1 | `metadata` mínimo (solo title/description). Falta `metadataBase`, canonical, Open Graph, Twitter Card, `robots`, `keywords`, `authors`, iconos. | Alta | ✅ Resuelto |
| 1.2 | No existe `sitemap.xml`. | Alta | ✅ `app/sitemap.ts` |
| 1.3 | No existe `robots.txt`. | Alta | ✅ `app/robots.ts` |
| 1.4 | Sin datos estructurados (JSON-LD `Person` / `WebSite`) → menos rich results. | Media | ✅ en `layout.tsx` |
| 1.5 | Sin `manifest` / theme-color (PWA + móvil). | Media | ✅ `app/manifest.ts` |
| 1.6 | Sin imagen Open Graph para compartir en redes. | Media | ⚠️ Se referencia una imagen existente; conviene crear una 1200×630 dedicada. |
| 1.7 | Verificación de Google Search Console pendiente (requiere tu cuenta). | Alta | ⏳ Campo `verification.google` listo; falta el token. |

## 2. Rendimiento / optimización — hallazgos

| # | Hallazgo | Severidad | Estado |
|---|----------|-----------|--------|
| 2.1 | Imágenes muy pesadas en `public/img`: `proj-set.jpg` 24 MB, `sistema-poster.jpg` 9 MB, `proj-estrategia.jpg` 6,4 MB, carpeta `world` 31 MB. Impactan LCP y ancho de banda. | Alta | ⏳ Recomendado comprimir (ver §7). |
| 2.2 | `hero-transition` carga el video con `preload="auto"` (descarga completa temprana). | Media | ✅ Pasado a `preload="metadata"`. |
| 2.3 | Source maps de producción podrían exponer el código. | Baja | ✅ `productionBrowserSourceMaps: false`. |
| 2.4 | `cacheComponents`/`partialPrefetching` requieren runtime Node y son incompatibles con export estático (no se usan `use cache`). | — | ✅ Retirados para el build de export. |
| 2.5 | Código muerto: componentes no referenciados (`hero`, `experience*`, `mano-*`, `laboratorio`, `flujos`, `procesos`, `audiovisual`…). No pesan en el bundle de la página (tree-shaking) pero ensucian el repo. | Baja | ⏳ Limpieza opcional. |

## 3. Ciberseguridad — hallazgos

| # | Hallazgo | Severidad | Estado |
|---|----------|-----------|--------|
| 3.1 | Sin cabeceras de seguridad (CSP, HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy). | Alta | ✅ `public/_headers` (Cloudflare Pages). |
| 3.2 | Enlaces `target="_blank"` sin `rel="noopener noreferrer"` → reverse tabnabbing. | Media | ✅ Corregidos en los componentes activos. |
| 3.3 | Email de contacto en claro en el HTML (`mailto:`). Es tu propio contacto, es válido, pero aumenta spam. | Baja | ⏳ Opcional: ofuscar o usar formulario. |
| 3.4 | Static export no permite `headers` en `next.config` → por eso las cabeceras van en `_headers` de Cloudflare. | — | ✅ Aplicado. |

## 4. Animaciones — hallazgos

| # | Hallazgo | Severidad | Estado |
|---|----------|-----------|--------|
| 4.1 | GSAP/ScrollTrigger y Three.js corren por sección; ya existe respeto a `prefers-reduced-motion` en la mayoría. | Baja | ✅ Correcto en secciones activas. |
| 4.2 | El reel de Three.js (casos) pausa el render cuando la pestaña está oculta (`document.hidden`) y por visibilidad. | — | ✅ Buen patrón ya presente. |
| 4.3 | Los videos tile usan `preload="none"` + play/pausa por IntersectionObserver. | — | ✅ Correcto. |

## 5. Seguimiento / analítica — hallazgos

| # | Hallazgo | Severidad | Estado |
|---|----------|-----------|--------|
| 5.1 | No hay analítica instalada. | Alta | ✅ Scaffolding `components/analytics.tsx` (GA4 + Cloudflare Web Analytics por variables de entorno; no cargan nada si no hay ID). |
| 5.2 | Para indexación de Google: Search Console + envío de sitemap. | Alta | ⏳ Requiere tu cuenta (ver §6). |

---

## 6. Qué necesito de ti (conexión de herramientas y dominio)

Estas piezas necesitan **tus cuentas** (no puedo crearlas ni autenticarme por ti):

1. **Dominio**: el nombre final (p. ej. `santiagomunoz.com`) y dónde está registrado.
2. **Google Search Console**: el token de verificación (meta `google-site-verification`)
   o verificamos por DNS cuando el dominio esté en Cloudflare.
3. **Google Analytics 4** (opcional pero recomendado): el `Measurement ID` (`G-XXXXXXX`).
4. **Cloudflare**: cuenta (free) para crear el proyecto de Pages y apuntar el dominio.

## 7. Despliegue — plan (Cloudflare Pages, capa free)

1. Build de export: `next build` → genera `/out` con el sitio estático.
2. Crear proyecto en Cloudflare Pages:
   - Build command: `next build`
   - Output directory: `out`
   - (o `wrangler pages deploy out` con el CLI).
3. Cabeceras y caché vía `public/_headers` (ya incluido).
4. Apuntar el dominio (DNS en Cloudflare) y activar SSL automático.
5. Activar **Cloudflare Web Analytics** (gratis, sin cookies) en el dashboard.
6. Verificar en Search Console y enviar `https://<dominio>/sitemap.xml`.

### Mejora opcional de alto impacto
Comprimir las imágenes pesadas de `public/img` (pueden bajar de ~90 MB a pocos MB sin
pérdida visible), lo que mejora LCP y la experiencia móvil. Lo puedo hacer en un paso aparte.
