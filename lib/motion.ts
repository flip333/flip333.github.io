import type { Variants } from "framer-motion";

/** Easing "expo-out": entradas premium */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_SOFT: [number, number, number, number] = [0.33, 1, 0.68, 1];

export const DUR = { fast: 0.4, base: 0.7, slow: 1.1 } as const;

/** Reveal genérico (opacity + y) */
export const reveal: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: DUR.base, ease: EASE } },
};

/** Blur-in: entra desenfocado y se enfoca (estilo distinto al reveal) */
export const blurIn: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(12px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: DUR.slow, ease: EASE },
  },
};

/** Contenedor que escalona hijos */
export const stagger = (step = 0.09, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: step, delayChildren: delay } },
});

/** Línea de titular con máscara + micro-rotación y blur (kinético) */
export const kLine: Variants = {
  hidden: { y: "118%", rotate: 3, filter: "blur(4px)" },
  show: {
    y: "0%",
    rotate: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: EASE },
  },
};

/** Palabra que sube, rota y se enfoca (para staggers de palabras) */
export const kWord: Variants = {
  hidden: { opacity: 0, y: "70%", rotate: 5, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: "0%",
    rotate: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: EASE },
  },
};
