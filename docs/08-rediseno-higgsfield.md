# Rediseño del portafolio + integración Higgsfield

> Documento de estructura y dirección **antes de ejecutar**. Objetivo: que el portafolio
> destaque entre otros perfiles volviéndolo más visual, cinematográfico e interactivo, y
> usando IA (Higgsfield) no solo como adorno sino como **demostración viva de lo que Santiago sabe hacer**.

---

## 1. La idea que nos hace destacar

El diferencial de Santiago no es "sé de IA" (eso ya lo dicen todos). Es:

> **Director audiovisual que además construye los sistemas.** Dirige la IA como un director de
> fotografía y la conecta como un ingeniero.

Entonces la tesis del rediseño es: **el portafolio ES la prueba.** No un listado de proyectos,
sino una pieza de cine dirigido con IA + un sistema que funciona. Si la navegación se siente
como entrar a un estudio/laboratorio cinematográfico, el visitante entiende el valor antes de
leer una sola palabra.

Tres principios rectores:
1. **Mostrar, no contar** — cada capacidad se *ve* funcionando (video, interacción), no se describe.
2. **Cine, no CV** — ritmo, escenas, transiciones; se recorre como un reel.
3. **La web misma es un caso de uso** — hecha con las mismas herramientas que ofrece.

---

## 2. Qué cambia respecto a lo actual

| Hoy | Problema | Propuesta |
|---|---|---|
| Busto 3D en el scroll | No convence, se siente genérico | **Eliminarlo.** Hero de video cinematográfico generado con Higgsfield (paleta DZP). |
| Secciones de cards | Correcto pero plano | Escenas a pantalla completa, lideradas por video, con transiciones de capítulo. |
| Sin muestra de "creación con IA" | Se cuenta pero no se ve | Nueva sección **Creación con IA** (flagship) con reels reales. |
| Navegación lineal simple | No memorable | Menú-índice de escenas con preview en video + indicador de progreso. |

Lo que **se conserva** (funciona y es fuerte): sistema editorial DZP (Anton / Inter / JetBrains
Mono, crema/tinta/rojo #ff3b1f, grano), el scroll horizontal del laboratorio, el cursor
personalizado, las capturas reales de los sitios y la grilla de procesos.

---

## 3. Dirección de diseño (reemplazo del busto)

**Hero nuevo = film loop dirigido con IA.** Un plano continuo (dolly/orbit) que atraviesa un
"laboratorio de ideas" abstracto en estética DZP (crema, tinta, un acento rojo, grano, halftone):
manos, máquinas, luz, tipografía en movimiento. Encima, tipografía editorial grande + el cursor
custom. Al hacer scroll, el hero encadena 2–3 clips cortos (capítulos) en vez de rotar un objeto.

Por qué un video y no otro 3D: es más impactante, carga una historia, y **demuestra Higgsfield**
en el primer segundo. El 3D genérico compite con el contenido; el film lo potencia.

**Elevación de movimiento (con la skill de diseño cargada):**
- Motion para reveal on-scroll, stagger, layout y gestos (ya en uso).
- GSAP ScrollTrigger *solo* si necesitamos un timeline cinematográfico sincronizado al scroll
  (pin + secuencia de clips). Evaluar licencia; si no, lo resolvemos con Motion `useScroll`.
- `prefers-reduced-motion` y posters estáticos como fallback siempre.

---

## 4. Nueva estructura / navegación (sitemap)

Pensado como **escenas de un reel**, no como scroll de secciones:

```
00 · Intro         Revelado de marca de 1.5s (opcional, skippable)
01 · Hero / Reel   Film loop IA + manifiesto en una línea
02 · Manifiesto    Quién (corto, Hackeando Cultura)
03 · Creación IA ★ NUEVA — galería cinematográfica de piezas hechas con IA (Higgsfield)
04 · Laboratorio   Proyectos: Sistemas de IA · Automatizaciones · Desarrollo web (scroll horizontal)
05 · Procesos      Fichas de flujos y plantillas (tendencias de IA)
06 · Trayectoria   Agencias + freelance + audiovisual (Behance) + IA para marcas
07 · Estrategia    Estrategia & paid media potenciada por IA
08 · Contacto      Cierre + CTAs
```

**Navegación que destaca (a elegir):**
- **A — Menú-escena cinematográfico:** overlay a pantalla completa; cada ítem es una escena con
  mini-preview en video al hacer hover. Indicador de progreso/escena fijo al borde. Transiciones
  de capítulo entre secciones. (Más memorable, más trabajo.)
- **B — Nav minimal actual, mejorada:** barra translúcida + índice lateral de puntos; se mantiene
  simple pero pulida. (Más rápido, menos "wow".)

Recomendación: **A**, porque la navegación es justo donde pedimos destacar.

---

## 5. Sección nueva: "Creación con IA" (flagship)

Es la vitrina del diferencial. Formato: galería cinematográfica (clips en loop, autoplay al
entrar en viewport, con sonido opcional al hover). Cada pieza = una capacidad distinta, con una
línea de "qué resuelve". Candidatas (ver §6 para el mapeo a Higgsfield):

- **Reel de dirección con IA** — control de cámara (dolly, orbit, crash zoom).
- **Personaje consistente** — un "doble" de marca de Santiago con Soul ID.
- **Host IA que presenta** — avatar parlante (Speak) que narra el portafolio.
- **Anuncio de producto** — demo de Ads 2.0 / paid media con IA.
- **Proyectos en movimiento** — capturas de los sitios convertidas en video (image-to-video).

---

## 6. Análisis de casos de uso de Higgsfield → piezas e insumos

Módulos confirmados de Higgsfield (dic 2026): **Cinema Studio / Camera Control** (50+ movimientos
de cámara sobre modelos como Veo, Kling, Seedance, WAN), **Soul / Soul ID** (imagen fotorreal +
personaje consistente desde 3–5 fotos), **Image-to-Video**, **Speak 2.0** (avatar parlante desde
guion + voz), **Ads 2.0 / Marketing Studio** (anuncio desde URL de producto, sin Soul ID),
**Lipsync Studio**, **Assist** (copiloto de prompt), **Diffuse** (app móvil), **MCP/CLI**.

| # | Módulo Higgsfield | Pieza para el portafolio | Sección | Insumos que aportamos |
|---|---|---|---|---|
| 1 | Soul + Soul ID | "Doble" de marca de Santiago (retrato estilizado DZP + set coherente) | Hero, Creación IA | 3–5 fotos reales de Santiago, paleta DZP, prompt de estilo |
| 2 | Cinema Studio / Camera Control | **Hero film loop** (orbit/dolly por el laboratorio de ideas) | Hero | imagen base (Soul), lista de movimientos, duración, semilla |
| 3 | Camera Control | 2–3 clips "demo de dirección" (crash zoom, bullet time, 360) | Creación IA | imágenes base + preset por clip |
| 4 | Image-to-Video | Capturas de rafa, Pallay, Genflow y la oficina → clips con movimiento | Laboratorio | screenshots que ya tenemos |
| 5 | Speak 2.0 | **Host IA** que presenta el portafolio / cada capacidad | Intro o Creación IA | guion corto (20–30s), voz, retrato Soul |
| 6 | Ads 2.0 / Marketing Studio | Demo de anuncio de producto (paid media con IA) | Estrategia, Creación IA | URL/producto de ejemplo o de un cliente con permiso |
| 7 | Lipsync Studio | Sincronía de labios para el host (si no basta Speak) | Creación IA | clip + pista de audio |

### Insumos de la web (a producir / reunir)
- **1 hero loop** (10–15s, DZP, seamless, con poster .jpg) — pieza #2.
- **4–6 clips cortos** (5–8s c/u) para la galería "Creación con IA" — piezas #1,#3,#5,#6.
- **Set de personaje Soul** de Santiago (3–6 imágenes) — pieza #1.
- **Clips de proyectos** (image-to-video de los 3 sitios + oficina) — pieza #4.
- **Posters .jpg** de cada video (carga rápida + fallback).
- Ya disponibles: capturas reales de sitios, textura de grano, imagen Content Studio (Flow).

### Insumos técnicos (para que no pese)
- Comprimir cada clip a < 4–5 MB (MP4 H.264 + WebM/AV1 si se puede), `preload="none"`, `poster`.
- Autoplay `muted` + `playsInline`; sonido solo on-hover/opt-in.
- Lazy-load por viewport; `prefers-reduced-motion` → mostrar poster.
- Límite: máximo 2–3 videos reproduciéndose a la vez (pausar los fuera de pantalla).
- `next/image` para estáticos; `next/font` ya en uso.

---

## 7. Fases de ejecución (cuando aprobemos)

1. **Insumos IA** — generar en Higgsfield (hero loop, personaje Soul, clips galería, host) + posters.
2. **Base de diseño** — tokens/refinamiento, retirar busto 3D, componente `<SceneVideo>` (video + poster + lazy + reduced-motion).
3. **Hero + navegación** — film loop + menú-escena (opción A) + indicador de progreso.
4. **Sección Creación con IA** — galería cinematográfica.
5. **Elevar secciones existentes** — laboratorio con clips, transiciones de capítulo.
6. **Responsive + performance + accesibilidad** — mobile, Lighthouse, posters, reduced-motion.
7. **Deploy** (Vercel) cuando esté el proyecto real.

---

## 8. Decisiones tomadas (2026-12-16)
1. **Hero:** ✅ Film loop con IA (Higgsfield, estética DZP).
2. **Navegación:** ✅ Menú-escena cinematográfico (opción A) con preview en video + indicador de progreso.
3. **Alcance:** ✅ Por fases — arrancamos con **hero + sección "Creación con IA"**, luego el resto.

## 9. Pendiente para arrancar la ejecución
- [ ] **Conectar el MCP de Higgsfield** (lo va a hacer Santiago) para poder generar los insumos.
- [ ] **3–5 fotos buenas de Santiago** para el personaje Soul (pieza #1).
- [ ] **Decidir el Host IA parlante** (Speak): ¿entra en la primera fase o lo dejamos para después?
- [ ] Con eso: Fase 1 (insumos IA) → Fase 2 (base + retirar busto + `<SceneVideo>`) → Fase 3 (hero + menú-escena) → Fase 4 (Creación con IA).
