# 06 · Referencias técnicas (repos y librerías)

Investigación para aterrizar la experiencia: evolución 3D con scroll, referencias tipo **n8n** (flujos),
más interactividad y un universo visual identificable. Deja de ser vago: esto es lo que vamos a usar.

---

## 1. Evolución 3D con el scroll (scroll-driven 3D)

El patrón que quieres: el objeto/cámara 3D **evoluciona a medida que haces scroll** (no solo gira).

**Librería base (ya instalada):** `@react-three/drei` →
- `<ScrollControls>` crea un contenedor de scroll sobre el canvas.
- `useScroll()` da el `offset` (0→1) y rangos para disparar cambios por tramo.
- Se combina con `useFrame` para mover cámara/geometría según el scroll.

**Refuerzo de timeline (opcional):** GSAP `ScrollTrigger` o **Theatre.js** para secuencias tipo "película".

**Repos / ejemplos de referencia:**
- `Lameda12/portfolio` — Next.js + R3F; la **cámara recorre un path** al hacer scroll. → github.com/Lameda12/portfolio
- `sen-3d-resume` (dayinji) — un **CV 3D scroll-driven** con R3F + postprocessing + framer-motion.
- Codrops — "Camera fly-through on scroll (Theatre.js + R3F)" y "Scroll-driven 3D image tube" (tutoriales con código).
- Ejemplos oficiales de `pmndrs/drei` (carpeta examples) para ScrollControls.

**Cómo lo aplicamos:** la sección 01 ("El sistema") pasa de "girar en su sitio" a **evolucionar con el scroll**:
una idea (punto) → se despliega en nodos → se conecta en sistema → se "ilumina". El scroll cuenta la historia.

---

## 2. Referencias tipo n8n (flujos de nodos)

Lo que pediste: que la sección de **referencias se vea como la interfaz de n8n**, con flujos de ejemplo
acordes a tu perfil.

**Librería:** **React Flow — `@xyflow/react`** (MIT, ~38k★, el estándar para editores de nodos/flujos).
- Nodos y conexiones personalizables (`Handle`, `Position`, custom nodes/edges).
- Es la base visual de muchísimas apps tipo n8n (canvas de nodos arrastrables, conectados, con minimapa).

**Cómo lo aplicamos:** cada "referencia" es un **flujo de ejemplo** en un mini-canvas estilo n8n, con tu lenguaje:
- **Flujo de contenido:** `Brief → Guion (IA) → Producción → Multiformato → Publicación`.
- **Flujo de agentes:** `Trigger → Agente research → Agente redacción → Revisión humana → Entrega`.
- **Flujo de automatización:** `Formulario → Clasifica (IA) → CRM → Seguimiento → Reporte`.
- **Flujo de estrategia:** `Datos → Insight → Plan → Pauta → Medición`.

Nodos con íconos on-brand, conexiones animadas (dots que fluyen), y al pasar el mouse se resalta el flujo.
Esto **muestra el alcance** de trabajar contigo de forma interactiva y reconocible (todos conocen n8n).

---

## 3. Universo visual identificable (Magnific)

En vez de imágenes sueltas, un **set coherente** que dé identidad: mismo tratamiento (oscuro, grano,
acento ámbar "luz" + verde-señal "dato"). Se arma con `stock_search` (consistencia de estilo) y, si hace
falta algo único, `images_generate` on-brand. Úsalo para: fondo del hero, texturas de sección y nodos.

---

## 4. Más interactividad (hoy solo la 01)

- **Hero:** una entrada 3D ligera que reacciona al cursor/scroll.
- **Intro:** ya revela palabra por palabra; sumar un elemento que se "arma" con el scroll.
- **Referencias:** los flujos n8n interactivos (arrastrar/hover).
- **Transiciones entre secciones** tipo "capítulos" (cortinas), como el referente.
- **Menú funcional** (overlay) y cursor contextual.

---

## 5. Plan concreto (sprints)

1. **Flujos n8n (referencias):** instalar `@xyflow/react`, construir 3–4 flujos de ejemplo on-brand. *(alto impacto, bajo riesgo)*
2. **Evolución 3D con scroll:** pasar la sección 01 a `ScrollControls`/`useScroll` — la idea se despliega en sistema al bajar.
3. **Universo Magnific:** set coherente de assets + aplicarlo a hero y secciones.
4. **Navegación del referente:** menú overlay + transiciones de sección + afinado de animaciones.
5. **Pulido:** performance (lazy del 3D), accesibilidad, móvil.

> Nota: `@xyflow/react` es MIT y se instala con `npm i @xyflow/react`. drei ya está instalado.

---

## 6. Referencia: oso95/scroll-world (el "mundo" que imagina Santiago)

Qué es realmente (investigado): **NO es React Three Fiber.** Es un *skill* (MIT, ~11.6k★) que arma un
**landing "fly-through"** donde el **scroll rebobina un video pre-renderizado**: escenas tipo **diorama
isométrico generadas con IA** + clips de "cámara que entra" a cada escena, cosidos sin cortes (el motor
`scrub-engine.js` es JS puro, sin dependencias, portable a Next.js).

**Encaje:** perfecto para "mundo laboratorio creativo IA/tech" y es arte generado (on-brand). Reutilizable:
el mapeo scroll→tiempo, el lerp-then-seek y el fallback de solo-stills.

**Lo pesado/costoso:** necesita generar muchas imágenes + clips de video. Magnific ahora: **96 créditos**,
y 1 imagen = **135**; el video cuesta más. Así que el mundo generado requiere recargar/subir plan de
Magnific (o las APIs del skill: Higgsfield/Seedance).

### Dos caminos
- **A) Mundo 3D en tiempo real (R3F) — recomendado para ya, sin costo extra.** Evolucionar la escena 01
  actual a un verdadero "laboratorio" 3D por el que la cámara **viaja con el scroll**: piso/grid infinito,
  objetos tech flotando (cámara, pantallas, nodos), niebla y profundidad. Performante y mantenible.
- **B) Mundo generado (estilo scroll-world).** Dioramas IA + fly-through en video. Más "wow", pero pesado,
  costoso y requiere créditos/plan de Magnific (o el skill con sus APIs).
