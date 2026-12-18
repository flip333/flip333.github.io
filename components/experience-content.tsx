"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import StatusBar from "@/components/status-bar";
import Magnetic from "@/components/magnetic";
import Laboratorio from "@/components/laboratorio";
import Procesos from "@/components/procesos";
import TextureVideo from "@/components/texture-video";

const CLIENTES = [
  "Agencia MF",
  "MinTIC",
  "Canal 13",
  "ASPU",
  "Tejidos Pallay",
  "Genflow",
  "Rafa Trujillo",
];

const ESTRATEGIA = [
  {
    k: "Estrategia",
    t: "Primero el ángulo, luego las piezas",
    d: "Defino la narrativa, el sistema de contenido y el calendario. No publico por publicar: construyo una historia que se sostiene.",
  },
  {
    k: "Paid media con IA",
    t: "Pauta que aprende más rápido",
    d: "Campañas en Meta y Google con creativos y audiencias asistidos por IA — más aprendizaje por cada peso invertido.",
  },
  {
    k: "Creatividad a escala",
    t: "Muchas variantes, test real",
    d: "Decenas de versiones de un mismo mensaje para descubrir rápido qué conecta, sin frenar la producción.",
  },
  {
    k: "Medición",
    t: "Decisiones sobre datos, no corazonadas",
    d: "Dashboards que leen la pauta en vivo y mueven el presupuesto hacia lo que sí convierte.",
  },
];

/* ---------------- motion helpers ---------------- */

function useReveal(): Variants {
  const reduce = useReducedMotion();
  return {
    hidden: { opacity: 0, y: reduce ? 0 : 34 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
      {children}
    </p>
  );
}

/* ---------------- hero ---------------- */

function Hero() {
  const reveal = useReveal();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen flex-col justify-between px-6 py-20 md:px-12"
    >
      <motion.div
        style={{ y, opacity }}
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        className="pt-10"
      >
        <motion.p
          variants={reveal}
          className="mb-6 font-mono text-[11px] uppercase tracking-[0.3em] text-muted"
        >
          <span className="text-amber">●</span>&nbsp;&nbsp;Laboratorio de innovación · creatividad × tecnología
        </motion.p>
        <motion.h1
          variants={reveal}
          className="font-display uppercase leading-[0.84] tracking-[0.005em] text-[clamp(2.7rem,10vw,9.5rem)]"
        >
          Experimento
          <br />
          entre la idea
          <br />
          y el <span className="text-amber">sistema</span>
        </motion.h1>
        <motion.p
          variants={reveal}
          className="mt-8 max-w-lg text-base leading-relaxed text-paper/80 md:text-lg"
        >
          Vengo del audiovisual; hoy construyo con IA, automatización y código.
          Esto es en lo que ando — pruebo, rompo y aprendo, casi siempre en público.
        </motion.p>
        <motion.div variants={reveal} className="mt-9">
          <motion.a
            href="#laboratorio"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center gap-3 rounded-full border border-amber px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-amber transition-colors duration-300 hover:bg-amber hover:text-ink"
          >
            Entra al laboratorio
            <motion.span
              aria-hidden
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            >
              ↓
            </motion.span>
          </motion.a>
        </motion.div>
      </motion.div>
      <StatusBar />
    </section>
  );
}

/* ---------------- manifesto ---------------- */

function Manifesto() {
  const reveal = useReveal();
  return (
    <section className="relative px-6 py-28 md:px-12 md:py-40">
      <div className="grain absolute inset-0 -z-[1] bg-ink/85" />
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-15%" }}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        className="mx-auto max-w-4xl"
      >
        <motion.div variants={reveal}>
          <Label>[ Quién ]</Label>
        </motion.div>
        <motion.p
          variants={reveal}
          className="font-display uppercase leading-[0.95] tracking-[0.01em] text-[clamp(1.7rem,5vw,3.8rem)]"
        >
          Dirijo <span className="text-amber">Hackeando Cultura</span>, un laboratorio
          donde cruzo tecnología e industrias creativas.
        </motion.p>
        <motion.p
          variants={reveal}
          className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/75"
        >
          Soy realizador audiovisual y magíster en contenidos digitales. En el camino
          entendí algo: una buena historia se pierde si no hay un sistema que la mueva —
          así que me puse a construir esos sistemas. Pruebo IA, automatización y hasta
          blockchain en proyectos reales, muchas veces antes de que sean tendencia.
        </motion.p>
        <motion.p
          variants={reveal}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/60"
        >
          No tengo todas las respuestas. Tengo muchas ganas de experimentar — y bastante
          hecho para mostrarte de qué va.
        </motion.p>
      </motion.div>
    </section>
  );
}

/* ---------------- trayectoria ---------------- */

function Trayectoria() {
  const reveal = useReveal();
  return (
    <section className="relative px-6 py-28 md:px-12 md:py-36">
      <div className="absolute inset-0 -z-[1] overflow-hidden bg-ink/88">
        <TextureVideo opacity={0.12} blend="screen" />
      </div>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-15%" }}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        className="mx-auto max-w-4xl"
      >
        <motion.div variants={reveal}>
          <Label>[ Trayectoria ]</Label>
        </motion.div>
        <motion.p
          variants={reveal}
          className="font-display uppercase leading-[0.95] tracking-[0.01em] text-[clamp(1.6rem,4.6vw,3.4rem)]"
        >
          He trabajado para <span className="text-amber">agencias</span> y como
          freelance en proyectos muy distintos — y hoy implemento{" "}
          <span className="text-amber">sistemas con IA</span> para diferentes marcas.
        </motion.p>
        <motion.p
          variants={reveal}
          className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/70"
        >
          Vengo del audiovisual: dirección en set, contenido y campañas para marcas e
          instituciones. Esa base — saber contar una historia — es la que hoy conecto con
          tecnología para que, además de verse bien, funcione.
        </motion.p>

        <motion.div variants={reveal} className="mt-10 flex flex-wrap gap-3">
          {CLIENTES.map((c) => (
            <motion.span
              key={c}
              whileHover={{ y: -3 }}
              className="rounded-full border border-paper/20 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.15em] text-paper/70 transition-colors hover:border-amber hover:text-amber"
            >
              {c}
            </motion.span>
          ))}
        </motion.div>

        <motion.div variants={reveal} className="mt-10">
          <a
            href="https://www.behance.net/flipa1"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 font-display text-2xl uppercase tracking-wide text-paper transition-colors hover:text-amber md:text-3xl"
          >
            Ver mi portafolio audiovisual
            <span className="transition-transform group-hover:translate-x-1">↗</span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ---------------- estrategia & paid media ---------------- */

function Estrategia() {
  const reveal = useReveal();
  return (
    <section id="estrategia" className="relative px-6 py-28 md:px-12 md:py-40">
      <div className="grain absolute inset-0 -z-[1] overflow-hidden bg-ink/90">
        <TextureVideo opacity={0.12} blend="screen" />
      </div>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-15%" }}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        className="mx-auto max-w-5xl"
      >
        <motion.div variants={reveal}>
          <Label>[ 03 — Estrategia & medios ]</Label>
        </motion.div>
        <motion.h2
          variants={reveal}
          className="font-display uppercase leading-[0.88] tracking-tight text-[clamp(2.2rem,7vw,6rem)]"
        >
          La estrategia manda.
          <br />
          La <span className="text-amber">IA</span> la acelera.
        </motion.h2>
        <motion.p
          variants={reveal}
          className="mt-8 max-w-xl text-base leading-relaxed text-paper/80 md:text-lg"
        >
          No solo construyo sistemas: defino la estrategia y la llevo a medios. Uso IA
          para encontrar ángulos, producir variaciones y optimizar la pauta — para que
          cada peso invertido trabaje mejor.
        </motion.p>

        <motion.div
          variants={reveal}
          className="mt-12 grid gap-px overflow-hidden rounded-sm border border-paper/12 bg-paper/12 md:grid-cols-2"
        >
          {ESTRATEGIA.map((c) => (
            <div key={c.k} className="group bg-ink p-7 transition-colors hover:bg-ink-soft">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber">
                {c.k}
              </p>
              <h3 className="mt-2 font-display text-xl uppercase tracking-wide text-paper transition-colors group-hover:text-amber">
                {c.t}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-paper/65">{c.d}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ---------------- contacto ---------------- */

function Contacto() {
  const reveal = useReveal();
  return (
    <section id="contacto" className="relative px-6 py-28 md:px-12 md:py-40">
      <div className="grain absolute inset-0 -z-[1] bg-ink" />
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-15%" }}
        variants={{ show: { transition: { staggerChildren: 0.1 } } }}
        className="mx-auto max-w-5xl"
      >
        <motion.div variants={reveal}>
          <Label>[ Hablemos ]</Label>
        </motion.div>
        <motion.h2
          variants={reveal}
          className="font-display uppercase leading-[0.86] tracking-tight text-[clamp(2.6rem,9vw,8rem)]"
        >
          ¿Lo montamos
          <br />
          <span className="text-amber">juntos?</span>
        </motion.h2>
        <motion.p
          variants={reveal}
          className="mt-8 max-w-xl text-base leading-relaxed text-paper/80 md:text-lg"
        >
          Tráeme una idea, un reto o una vacante. Si algo de esto te resonó, escríbeme —
          me gusta tener con quién experimentar.
        </motion.p>
        <motion.div variants={reveal} className="mt-10 flex flex-wrap gap-4">
          <Magnetic>
            <a
              href="mailto:santiago.digital333@gmail.com?subject=Hablemos%20de%20un%20proyecto"
              className="rounded-full bg-amber px-8 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-ink transition-transform hover:scale-[1.03]"
            >
              Escríbeme →
            </a>
          </Magnetic>
          <a
            href="https://www.linkedin.com/in/santiago-mu%C3%B1oz-digital/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-paper/25 px-7 py-4 font-mono text-[11px] uppercase tracking-[0.16em] text-paper transition-colors hover:border-amber hover:text-amber"
          >
            LinkedIn ↗
          </a>
          <a
            href="https://www.behance.net/flipa1"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-paper/25 px-7 py-4 font-mono text-[11px] uppercase tracking-[0.16em] text-paper transition-colors hover:border-amber hover:text-amber"
          >
            Audiovisual ↗
          </a>
          <a
            href="/cv-santiago-munoz.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-paper/25 px-7 py-4 font-mono text-[11px] uppercase tracking-[0.16em] text-paper transition-colors hover:border-amber hover:text-amber"
          >
            CV ↓
          </a>
        </motion.div>
        <p className="mt-20 font-mono text-[10px] uppercase tracking-[0.2em] text-muted/70">
          © 2026 Santiago Muñoz · Bogotá, Colombia
        </p>
      </motion.div>
    </section>
  );
}

export default function ExperienceContent() {
  return (
    <div className="relative z-10 text-paper">
      <Hero />
      <Manifesto />
      <Laboratorio />
      <Trayectoria />
      <Procesos />
      <Estrategia />
      <Contacto />
    </div>
  );
}
