# 03 · Plan de desarrollo

Plan completo para construir el sitio: arquitectura de información, sistema de diseño, UX/UI, copy, stack,
3D/animación, SEO/performance, el **arsenal de skills y repos** por disciplina, y el **roadmap por sprints**.

---

## 1. Arquitectura de información (mapa del sitio)

```
/ (Home)
├─ Hero · statement + showreel + doble identidad (set ↔ sistema)
├─ Manifiesto · "Del set al sistema" (cómo trabajo: creatividad × IA)
├─ Proyectos · grid filtrable (IA / Estrategia / Web / Audiovisual) → /proyectos/[slug]
├─ Hackeando Cultura · bloque destacado → /hackeando-cultura
├─ Laboratorio · experimentos, demos IA, notas (autoridad tech) → /lab
├─ Servicios · qué hago por marcas y organizaciones
├─ Sobre mí · trayectoria destilada + certificaciones + CV descargable
└─ Contacto · CTA, formulario, agenda

/proyectos            · índice de casos
/proyectos/[slug]     · plantilla de caso (Rol·Reto·Qué construí·Resultado·Stack·Muestra)
/hackeando-cultura    · landing del proyecto insignia
/lab                  · notas + experimentos (feed MDX, base de SEO/autoridad)
/sobre-mi             · bio larga
```

**Principio de navegación:** 1 sola idea por sección, jerarquía clara, CTA de contacto siempre a un clic.

---

## 2. Sistema de diseño

- **Tokens:** color (base + luz ámbar + señal verde-cian + neutros), tipografía, espaciado (escala 4/8px),
  radios, sombras, duración/curvas de animación. Definidos como CSS variables + theme de Tailwind.
- **Tipografía:** display editorial (ej. *Clash Display / Fraunces / Boska*) + mono (*JetBrains Mono / Geist Mono*)
  + sans de lectura (*Inter / Geist*). Validar licencias (Fontshare es gratis y de alta calidad).
- **Componentes base (UI kit):** botón, badge/tag, card de proyecto, card de capacidad, nav, footer,
  bloque de caso, filtro, showreel player, bloque de métrica (para los "resultados"), formulario.
- **Modo:** dark-first (coherente con lo cinematográfico); opción light como fase 2.
- **Accesibilidad:** contraste AA mínimo, foco visible, navegación por teclado, `prefers-reduced-motion`.

---

## 3. UX/UI — decisiones clave

- **Home como recorrido guiado:** el usuario "entra al set" y "pasa al sistema"; una transición marca ese cruce.
- **Prueba antes que promesa:** cada afirmación va acompañada de un caso o un número.
- **Showreel sin fricción:** autoplay silenciado con control, peso optimizado, poster estático.
- **Microinteracciones con propósito:** hover de cards, cursor contextual en zona creativa, estados claros.
- **Mobile-first real:** el 60–70% del tráfico será móvil; el 3D y el video degradan con gracia.

---

## 4. Copywriting

- Framework base: **StoryBrand (el cliente es el héroe, Santiago es el guía)** + **PAS** para servicios.
- Entregables de copy: headline + subhead de cada sección, manifiesto, bios (corta/larga), 7 fichas de caso,
  microcopy de UI, meta titles/descriptions, CTAs.
- Lo redacto yo en borrador y lo iteramos. Referencia de voz: tono directo, técnico-humano, primera persona.

---

## 5. Stack técnico (recomendado)

| Capa | Elección | Por qué |
|---|---|---|
| Framework | **Next.js 15 (App Router) + TypeScript** | SEO, rendimiento, ecosistema, encaja con Vercel |
| Estilos | **Tailwind CSS** + CSS variables (tokens) | Velocidad + consistencia |
| Componentes | **shadcn/ui** (sobre Radix) | Accesibles, editables, sin dependencia pesada |
| Animación 2D | **Framer Motion** (`motion`) + **GSAP/ScrollTrigger** + **Lenis** | Transiciones y scroll cinematográfico |
| 3D | **React Three Fiber** + **@react-three/drei** + **postprocessing** | 3D declarativo en React; opción **Spline** para prototipo no-code |
| Contenido | **MDX** + Contentlayer (casos y /lab) | Casos versionados en el repo, fáciles de editar |
| Infra | **Vercel** (deploy, OG, analytics, speed-insights) | Ya conectado |
| Datos/forms | **Supabase** (contacto, newsletter, /lab dinámico) | Ya conectado |
| Email | **Resend** (formulario de contacto, newsletter) | Ya conectado |
| Analítica | **@vercel/analytics** + **Speed Insights** (+ GA4 opcional) | Medir objetivos del sitio |

**Alternativa ligera:** si priorizamos performance extrema sobre interactividad → **Astro + islas React**
solo donde haya 3D/animación. Recomendación: Next.js por el /lab y la autoridad editorial.

---

## 6. Animaciones y 3D

- **Hero:** una pieza 3D/motion que materialice "del set al sistema" (ej. foco de luz que se transforma en
  red de nodos/agentes). Prototipo rápido en **Spline**, versión final en **R3F** si pesa demasiado.
- **Scroll:** `Lenis` para suavizado + `ScrollTrigger`/Framer para revelar casos y métricas.
- **Transiciones de página:** shared layout / cortinas, sin romper el back del navegador.
- **Rendimiento del motion:** lazy-load del 3D, `prefers-reduced-motion`, fallback a imagen/vídeo en móvil.
- **Showreel y loops del hero:** generados/montados con **HyperFrames** + **Magnific video** + **media-use**.

---

## 7. SEO, performance y calidad

- **SEO técnico:** metadata API de Next, `sitemap.xml`, `robots.txt`, datos estructurados (Person/CreativeWork),
  OG images dinámicas con `@vercel/og`.
- **SEO de contenido:** /lab y casos apuntando a términos de autoridad (ver objetivos en doc 01).
- **Performance:** `next/image`, fuentes locales con `next/font`, code-splitting del 3D, presupuesto de
  peso por página; meta Lighthouse ≥ 90 en todo.
- **Accesibilidad:** auditoría con axe + navegación por teclado + contraste.
- **QA:** revisión con `/code-review`, limpieza con `/simplify`, chequeo con `/security-review` antes de lanzar.

---

## 8. 🧰 Arsenal: skills instaladas + repos/librerías por disciplina

> Esto responde directo a tu pedido de "skills y repos para UX/UI, copywriting, frontend, 3D, optimización".

### UX/UI y metodología
- **Skills:** `webdev-methodology` (método de construcción web), `artifact-design` + `artifact-diagramming`
  (fundamentos de diseño y diagramas), `dataviz` (bloques de métricas/gráficos para los "resultados").
- **Repos/librerías:** `shadcn/ui`, `Radix UI`, `lucide-react` (iconos), `tailwindcss`.
- **Referencia visual:** Awwwards, Godly.website, refero.design, Mobbin, land-book.

### Copywriting
- **Skills:** `genflow-content` (como referencia de voz/estructura de marca ya construida), redacción directa en sesión.
- **Frameworks:** StoryBrand (SB7), PAS, AIDA.

### Frontend
- **Skills:** `webdev-methodology`, `run` (levantar y ver la app), `code-review`, `simplify`.
- **Repos/librerías:** `Next.js`, `TypeScript`, `Tailwind`, `shadcn/ui`, `Contentlayer`/MDX.

### Animación y 3D
- **Skills:** `hyperframes` (+ `hyperframes-cli`, `hyperframes-registry`) para video/motion del sitio;
  `media-use` (música, SFX, voz, cutouts, grades); skills de **Magnific** (`magnific:scene3d`, `magnific:designs`,
  `magnific:spaces`, `magnific:brand-kit`, `magnific:character-pipeline`) para imagen/3D/branding con IA.
- **Repos/librerías:** `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, `three`,
  `framer-motion` (`motion`), `gsap` + `ScrollTrigger`, `lenis`, `theatre.js`; **Spline** para 3D no-code.
- **MCP de assets:** Magnific (imagen/video/3D/audio IA), google-flow (video IA), Canva.
- **Referencia 3D:** Bruno Simon, Codrops, Olivier Larose (animaciones Framer con código).

### Optimización / infra / calidad
- **Skills:** `security-review`, `code-review`, `simplify`, `init` (CLAUDE.md del proyecto).
- **Librerías:** `@vercel/og`, `@vercel/analytics`, `@vercel/speed-insights`, `next-sitemap`, `next/font`, `next/image`.
- **MCP:** Vercel (deploy, dominios, analítica), Supabase (DB/forms), Resend (email), Notion (gestión de contenido).

### Branding e impresos (bonus, si hace falta identidad física)
- **Skills:** `diseno-impreso-corporativo` (papelería/kits), `skill-creator` (crear skills propias del proyecto).

---

## 9. Roadmap por sprints

Sprints cortos (pensados para sesiones de trabajo contigo). Cada uno termina en algo visible.

### Sprint 0 — Fundamentos *(este documento)* ✅
Contexto, estrategia, concepto, curaduría, plan. **Falta:** validar concepto/paleta + completar métricas reales.

### Sprint 1 — Dirección de diseño
- Moodboard + validación del concepto rector y paleta.
- Design tokens + elección tipográfica + UI kit base.
- Wireframes de Home y plantilla de caso (baja fidelidad).
- *Entregable:* guía de estilo + wireframes.

### Sprint 2 — Esqueleto de desarrollo
- Scaffold Next.js + Tailwind + estructura de carpetas + tokens.
- Layout global (nav, footer), sistema de componentes base.
- Deploy preview en Vercel (CI desde el día 1).
- *Entregable:* sitio navegable vacío, en línea (preview).

### Sprint 3 — Contenido y casos
- Plantilla de caso en MDX + carga de los casos Tier 1–2.
- Copy de Home, Manifiesto, Servicios, Sobre mí.
- Showreel curado desde Behance.
- *Entregable:* sitio con contenido real y navegable.

### Sprint 4 — Hackeando Cultura + Laboratorio
- Landing de Hackeando Cultura.
- /lab con primeras 2–3 notas/experimentos (semilla de autoridad y SEO).
- *Entregable:* las dos secciones de autoridad vivas.

### Sprint 5 — Motion y 3D
- Hero animado (Spline → R3F), scroll cinematográfico, transiciones.
- Microinteracciones y pulido de UI.
- *Entregable:* la capa "wow", con fallbacks móviles.

### Sprint 6 — Optimización y lanzamiento
- SEO técnico, OG dinámico, sitemap, datos estructurados.
- Performance/accesibilidad (Lighthouse ≥ 90), QA con code-review/security-review.
- Dominio + analítica + formulario de contacto (Supabase + Resend).
- *Entregable:* **sitio en producción.**

### Sprint 7+ — Autoridad continua
- Cadencia de /lab (notas, experimentos, casos nuevos).
- Hackeando Cultura como contenido recurrente.
- Medición de objetivos y ajuste.

---

## 10. Lo que necesito de ti para avanzar

1. **Validar** el concepto rector ("Del set al sistema") y la paleta de arranque, o pedir variantes.
2. **Completar las métricas** `[por confirmar]` de la curaduría (doc 02) — es lo que vuelve prueba cada caso.
3. **Links/activos** de: Hackeando Cultura, Genflow, web de Rafa, demo de la oficina de agentes, outputs del
   sistema de contenido MCP. (Lo que tengas; el resto lo estructuramos juntos.)
4. **Decidir dominio** (¿santiagomunoz.co / .com / nombre de marca?) para configurarlo en Vercel.
