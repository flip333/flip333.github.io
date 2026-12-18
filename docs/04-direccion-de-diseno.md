# 04 · Dirección de diseño (referente: armanbusatlic.com)

Este documento convierte el referente **[armanbusatlic.com](https://armanbusatlic.com/)** en una guía
construible para tu sitio. Concreta la parte visual/interacción del concepto **"Del set al sistema"**
(doc 01) y es el insumo del **Sprint 1** (doc 03).

---

## 0. Qué adaptamos y qué hacemos 100% propio

> Importante, por ética y por estrategia (no queremos un clon, queremos *tu* marca).

**Sí adaptamos (el sistema, que además es un género de diseño común de Framer/Awwwards):**
- La **estructura** de secciones y el orden narrativo.
- El **sistema visual**: dark cinematográfico, tipografía condensada gigante, labels monoespaciados,
  numeración `[001]`, status bar, marquees, showcase de proyectos sticky.
- Los **patrones de interacción/motion**.

**No copiamos (es su identidad, no la tuya):**
- Su **copy**, su **nombre/logo**, sus **fotos**, sus **precios**, su **marca**.
- Tu contenido, tus imágenes (tienes material audiovisual real), tu voz y tu paleta son **tuyos**.

**Tu ventaja sobre el template:** Arman vende una estética cinematográfica *prestada*; tú **eres director
de cine y TV**. Tu hero puede usar material audiovisual propio y real. Eso es incopiable.

---

## 1. Anatomía del referente (sección por sección)

| # | Sección referente | Qué hace | Tu versión |
|---|---|---|---|
| 1 | **Hero** | Foto full-bleed + titular condensado gigante + CTA marquee + status bar | Frame/showreel tuyo + "Director de Ecosistemas Digitales" + CTA "Trabajemos" |
| 2 | **Intro/posicionamiento** | "FOUNDER-LED / BUILT FOR GROWTH" + párrafo grande con reveal | "Del set al sistema" + manifiesto |
| 3 | **MY STACK. MY EDGE.** | 8 tarjetas de herramientas | Tu stack: IA/Agentes, Automatización, Dev Web, Audiovisual, Datos, etc. |
| 4 | **FEATURED WORKS** | Showcase sticky: ©año, nombre, tags (WEBSITE/CONCEPT/SEO) + imagen grande | Tus casos héroe (doc 02) con tags IA/Estrategia/Web/Audiovisual |
| 5 | **WHAT I BUILD** `[001]–[005]` | Servicios numerados con bullets + tags de capacidad | Tus servicios (ver §4 abajo) |
| 6 | **MY CAPABILITIES** | Marquee de palabras clave | Marquee: AGENTES · MCP · AUTOMATIZACIÓN · PAID MEDIA · 3D · DIRECCIÓN… |
| 7 | **Stats** | Contadores (+proyectos, +automatizaciones, idiomas) | Tus números reales (doc 02, `[por confirmar]`) |
| 8 | **Testimonios** | "In Their Words" 03/03 | Testimonios de clientes/entidades (PNUD, MinTIC, marcas) |
| 9 | **Proceso** | STRATEGY → BUILD → GROWTH con frases | ESTRATEGIA → DIRECCIÓN → SISTEMA → CRECIMIENTO |
| 10 | **Packages/Pricing** | Paquetes "FROM €999" | *Opcional:* paquetes o solo "Agenda una llamada" |
| 11 | **Footer/Contacto** | CTA final + status | Contacto + enlaces (Behance, LinkedIn) + Hackeando Cultura |

**Añadidos tuyos que el referente no tiene (tu diferenciador):**
- **Bloque audiovisual / showreel** real enlazado a Behance.
- **Hackeando Cultura** como sección insignia.
- **Laboratorio / Notas** (autoridad tech + SEO).

---

## 2. Sistema de diseño adaptado

### Color
- **Fondo:** near-black (`#0A0A0B` / `#09090B`). Dark-first, cinematográfico.
- **Acento primario — "Luz":** **ámbar-naranja** (`#FF6A2C`–`#F5A524`). *Nota:* el naranja del referente aquí
  tiene sentido propio para ti → es **luz de tungsteno / golden hour** del set de cine. On-brand y con significado.
- **Acento secundario (micro) — "Señal/dato":** verde-cian sutil (`#3BE8B0`) solo para detalles técnicos (reloj, estados).
- **Neutros:** blancos rotos (`#F5F5F3`) y grises (`#8A8A8A`) para jerarquía.

### Tipografía
- **Display (titulares gigantes, uppercase, condensado):** opciones gratis de Fontshare → **Clash Display**,
  **Khand**, o **Archivo Expanded/Anton** para el peso máximo. Debe gritar y comprimirse como el referente.
- **Mono (labels, `[001]`, status bar, años):** **JetBrains Mono** o **Geist Mono**.
- **Texto (lectura):** **Inter** o **Geist**.

### Elementos de firma (los que dan el "look")
- **Status bar** (superior o inferior): ubicación `[BOGOTÁ, COLOMBIA]` · `DISPONIBLE PARA PROYECTOS` · **reloj en vivo** · estado.
- **Numeración con corchetes** `[001]`, `[002]`… y `©2025` en labels mono.
- **Marquees** (cintas que se desplazan) para CTAs y capacidades.
- **Grid/scanline muy sutil** y grano fino sobre las imágenes (coherente con lo fílmico).
- **Cards de proyecto grandes** con imagen cinematográfica + label mono encima.

### Motion (lo que lo hace sentir "premium")
- **Smooth scroll** con `Lenis`.
- **Reveals de texto** por línea/palabra al entrar en viewport (Framer Motion / GSAP SplitText).
- **Secciones sticky** (el titular se queda fijo mientras pasan los proyectos).
- **Marquees** infinitos.
- **Contadores** animados en stats.
- **Cursor** contextual en zona creativa (opcional).
- **Preloader** con el logo/porcentaje (opcional, muy del género).
- Todo respeta `prefers-reduced-motion` y degrada en móvil.

---

## 3. El Hero (la decisión más importante)

El referente usa una foto fija potente. **Tú puedes subir la apuesta** con tu oficio:
- **Opción A (recomendada):** loop de **showreel** silenciado (frames tuyos de *Moldeando la luz* / sets),
  con grano y viñeta, titular condensado encima: **"DIRIJO ECOSISTEMAS DIGITALES"**.
- **Opción B:** foto cinematográfica fija tuya en set + titular (más cercano al referente, más liviano).
- **Opción C:** hero híbrido: arranca con luz de set (video) y "transiciona" a una red de nodos/agentes 3D
  → literal *"del set al sistema"*. (La más ambiciosa; va en Sprint 5.)

Microtexto del status bar debajo: `BOGOTÁ, CO · DISPONIBLE · [reloj] · DIRECTOR DE ECOSISTEMAS DIGITALES`.

---

## 4. Servicios (equivalente a "WHAT I BUILD", con tu contenido)

- `[001]` **Ecosistemas de contenido con IA** — pipelines multiformato (MCP · Magnific · Higgsfield) a escala.
- `[002]` **Agentes y automatización** — oficinas de agentes (CrewAI), flujos que quitan trabajo repetitivo.
- `[003]` **Sitios y producto digital** — webs premium y productos (Next.js/custom), de la estrategia al deploy.
- `[004]` **Estrategia, Paid Media & Growth** — campañas, analítica y crecimiento medible.
- `[005]` **Dirección audiovisual** — dirección, foto y video que le dan alma a todo el sistema.

Cada uno con bullets + tags de capacidad + "Ver servicio →", como el referente.

---

## 5. Implicación técnica (actualiza doc 03)

- **Decisión tomada:** **Next.js (App Router) + deploy en Vercel + Framer Motion** como motor de animación.
  Arman está hecho en Framer; nosotros replicamos el mismo look con **custom en Next.js** (control total de 3D,
  /lab y SEO editorial). Framer Motion maneja los reveals/transiciones; **Lenis** aporta el smooth scroll;
  GSAP queda solo como opcional si una animación puntual lo pide.
  - El detalle de cada animación está en [`05-plan-animaciones.md`](05-plan-animaciones.md).
- Las imágenes/loops del hero y showcase: montadas con **HyperFrames** + **Magnific video** + **media-use** (grano, grade, LUT).
- Fuentes vía **Fontshare** (gratis) cargadas con `next/font`.

---

## 6. Siguiente paso

Con esta dirección aprobada, el **Sprint 1** produce: moodboard de 1 lámina + design tokens en código +
prueba tipográfica + **prototipo del Hero + status bar** navegable en local para validar el "look" antes de
construir el resto.
