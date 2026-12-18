# 05 · Plan de animaciones (Framer Motion)

Blueprint de movimiento para replicar el "feel" de **armanbusatlic.com** con **Framer Motion** en Next.js.
Cada patrón incluye su **receta**: qué hook/prop usar y un snippet de referencia.

**Stack de motion:**
- `framer-motion` (motor de animación; hoy también publicado como el paquete `motion` — imports equivalentes).
- `lenis` (smooth scroll con inercia; Framer Motion lee el scroll nativo que Lenis gobierna).
- Opcional: `gsap` + `SplitText` solo si un efecto puntual de tipografía lo requiere.

---

## 1. Principios y tokens de motion

Animar **solo `transform` y `opacity`** (nunca `width/top/left`). Todo con `once: true` donde aplique y
respetando `prefers-reduced-motion`.

```ts
// lib/motion.ts
export const EASE = {
  out:   [0.22, 1, 0.36, 1],   // "expo-out": entradas premium
  inOut: [0.65, 0, 0.35, 1],
} as const;

export const DUR = { fast: 0.4, base: 0.7, slow: 1.1 } as const;

// Reveal estándar reutilizable
export const reveal = {
  hidden:  { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: DUR.base, ease: EASE.out, delay: i * 0.08 },
  }),
};
```

**Accesibilidad (obligatorio):**
```tsx
import { useReducedMotion } from "framer-motion";
const reduce = useReducedMotion(); // si true → desactivar y/parallax, dejar solo opacity
```

---

## 2. Smooth scroll (base de todo)

```tsx
// app/providers/SmoothScroll.tsx  (client component en el layout)
"use client";
import { useEffect } from "react";
import Lenis from "lenis";
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    const raf = (t: number) => { lenis.raf(t); requestAnimationFrame(raf); };
    const id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);
  return <>{children}</>;
}
```

---

## 3. Catálogo de animaciones del referente → receta Framer Motion

### 3.1 Preloader (entrada, 0→100)
Contador que sube y luego "cortina" que revela el hero.
- **Receta:** `useMotionValue` + `animate()` para el número; salida con `AnimatePresence` (panel que sube con `y: '-100%'`).

### 3.2 Hero — titular con reveal por líneas (máscara)
El efecto estrella: cada línea sube desde abajo tras una máscara, con stagger.
```tsx
const container = { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } };
const line = { hidden: { y: "110%" }, show: { y: 0, transition: { duration: 0.9, ease: EASE.out } } };

<motion.h1 variants={container} initial="hidden" animate="show">
  {["DIRIJO", "ECOSISTEMAS", "DIGITALES"].map((l) => (
    <span key={l} className="block overflow-hidden">      {/* máscara */}
      <motion.span variants={line} className="block">{l}</motion.span>
    </span>
  ))}
</motion.h1>
```

### 3.3 Hero — parallax de la imagen/video de fondo
```tsx
const ref = useRef(null);
const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
<motion.div ref={ref} style={{ y, scale }} className="absolute inset-0">{/* video/imagen */}</motion.div>
```

### 3.4 Status bar — reloj en vivo + fade-in
El reloj es estado (no motion); el bloque entra con un fade suave.
```tsx
const [now, setNow] = useState("");
useEffect(() => { const t = setInterval(() => setNow(new Date().toLocaleTimeString("es-CO")), 1000); return () => clearInterval(t); }, []);
<motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.2, duration:DUR.base}}>…{now}…</motion.div>
```

### 3.5 Marquee infinito (CTAs "TRABAJEMOS", capacidades)
```tsx
function Marquee({ items }: { items: string[] }) {
  return (
    <div className="overflow-hidden whitespace-nowrap">
      <motion.div className="inline-flex gap-8"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 22, ease: "linear", repeat: Infinity }}>
        {[...items, ...items].map((t, i) => <span key={i}>{t}</span>)}
      </motion.div>
    </div>
  );
}
```

### 3.6 Reveal de secciones al hacer scroll (texto/bloques)
```tsx
<motion.div variants={reveal} custom={0}
  initial="hidden" whileInView="show" viewport={{ once: true, margin: "-15%" }}>
  …contenido…
</motion.div>
```
Para listas (servicios, bullets) usar `staggerChildren` en el contenedor + `custom={i}`.

### 3.7 Featured Works — titular sticky + proyectos que pasan
Encabezado fijo con CSS (`position: sticky; top: 0`) mientras las imágenes grandes entran con scale/opacity.
```tsx
const { scrollYProgress } = useScroll({ target: cardRef, offset: ["start end", "center center"] });
const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
const opacity = useTransform(scrollYProgress, [0, 1], [0.4, 1]);
<motion.article ref={cardRef} style={{ scale, opacity }}>…</motion.article>
```

### 3.8 Contadores de stats (+ proyectos, + automatizaciones)
```tsx
function Counter({ to }: { to: number }) {
  const ref = useRef(null); const inView = useInView(ref, { once: true });
  const mv = useMotionValue(0); const rounded = useTransform(mv, (v) => Math.round(v));
  useEffect(() => { if (inView) animate(mv, to, { duration: 2, ease: EASE.out }); }, [inView]);
  return <motion.span ref={ref}>{rounded}</motion.span>;
}
```

### 3.9 Service cards `[001]` — hover y entrada
```tsx
<motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }}
  whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 24 }} />
```

### 3.10 Transiciones de página (App Router)
```tsx
// app/template.tsx  (se re-monta en cada navegación)
"use client";
import { motion } from "framer-motion";
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: DUR.base, ease: EASE.out }}>
      {children}
    </motion.div>
  );
}
```
*(Para una "cortina" de transición más cinematográfica se añade un overlay con `AnimatePresence`.)*

### 3.11 Botón magnético + cursor contextual (opcional, muy "premium")
```tsx
const x = useMotionValue(0), y = useMotionValue(0);
const sx = useSpring(x, { stiffness: 150, damping: 15 }); const sy = useSpring(y, { stiffness: 150, damping: 15 });
// onMouseMove: setear x/y al offset del puntero respecto al centro; onMouseLeave: volver a 0
<motion.button style={{ x: sx, y: sy }} />
```

---

## 4. Tabla resumen (referente → API de Framer Motion)

| Efecto del referente | Hook / API principal |
|---|---|
| Reveal de titular por líneas | `variants` + `staggerChildren` + máscara `overflow-hidden` |
| Parallax de fondo | `useScroll` + `useTransform` |
| Marquee infinito | `animate={{x}}` + `repeat: Infinity` |
| Reveal al entrar en viewport | `whileInView` + `viewport={{once}}` |
| Showcase sticky | CSS `sticky` + `useScroll`/`useTransform` |
| Contadores | `useMotionValue` + `useInView` + `animate()` |
| Hover de cards/botones | `whileHover` + `spring` |
| Transición de página | `app/template.tsx` + `AnimatePresence` |
| Cursor/imán | `useMotionValue` + `useSpring` |

---

## 5. Rendimiento y buenas prácticas

- Solo `transform`/`opacity`; añadir `will-change` con moderación.
- `viewport={{ once: true }}` para no re-animar al volver a subir.
- Lazy-load de secciones pesadas (3D) y del video del hero (`poster` estático + carga diferida).
- `useReducedMotion()` → reemplazar `y`/`scale`/parallax por un fade simple.
- Medir con Lighthouse; el motion no debe bajar de 90 el score.

---

## 6. Orden de implementación (dentro del Sprint 5, doc 03)

1. SmoothScroll (Lenis) + tokens de motion.
2. Hero: reveal de titular + parallax + status bar.
3. Reveals de sección genéricos (`whileInView`).
4. Marquees + contadores.
5. Featured Works sticky.
6. Transiciones de página.
7. Extras (imán/cursor/preloader) si sobra tiempo.
