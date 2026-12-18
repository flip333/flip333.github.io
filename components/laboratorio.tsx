"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import TextureVideo from "@/components/texture-video";

/* ---------------- data ---------------- */

type Card =
  | { type: "img"; name: string; tag: string; desc: string; img: string }
  | { type: "concept"; name: string; tag: string; desc: string; motif: "agent" | "auto" };

type Cat = { n: string; title: string; line: string; cards: Card[] };

const CATS: Cat[] = [
  {
    n: "01",
    title: "Sistemas de IA",
    line: "Agentes y asistentes que hacen trabajo real — no demos de cinco minutos.",
    cards: [
      {
        type: "img",
        name: "La oficina de agentes",
        tag: "Agentes · a la vista",
        desc: "¿El problema? Un equipo chico que no da abasto y la IA que parece una caja negra. Monté una oficina de agentes que trabajan en paralelo y muestran qué hacen: confías en lo que ves, no en la magia.",
        img: "/img/casos/oficina-agentes.jpg",
      },
      {
        type: "img",
        name: "Content Studio",
        tag: "IA · Contenido",
        desc: "Producir contenido constante agota a cualquiera. Este motor convierte una idea en guion, diseño y video on-brand — listo para publicar.",
        img: "/img/casos/content-studio-ia.jpg",
      },
      {
        type: "concept",
        name: "Agente de ventas 24/7",
        tag: "Ventas",
        desc: "Deja de perder leads por no contestar a tiempo. Responde, califica y agenda solo, sincronizado con tu CRM — también mientras duermes.",
        motif: "agent",
      },
      {
        type: "concept",
        name: "Recepcionista de voz IA",
        tag: "Voz",
        desc: "Contesta el teléfono, resuelve lo básico y solo te pasa lo que de verdad necesita una persona. Nunca suena ocupado.",
        motif: "agent",
      },
      {
        type: "concept",
        name: "Analista que habla tu data",
        tag: "Datos",
        desc: "Pregúntale a tus números en lenguaje natural y recibe el gráfico y la conclusión — no otra hoja de cálculo que nadie abre.",
        motif: "agent",
      },
    ],
  },
  {
    n: "02",
    title: "Automatizaciones",
    line: "Procesos que corren solos para que tu equipo deje de hacer lo repetitivo.",
    cards: [
      {
        type: "concept",
        name: "De formulario a todo listo",
        tag: "Onboarding",
        desc: "Un cliente llena un formulario y, solo, se crea su carpeta, su contrato y su primer correo. Cero copiar y pegar.",
        motif: "auto",
      },
      {
        type: "concept",
        name: "Vigía de competencia",
        tag: "Mercado",
        desc: "Rastrea precios y novedades de tu competencia y te avisa en Slack cuando algo se mueve. Enterarte primero, sin mirar tú.",
        motif: "auto",
      },
      {
        type: "concept",
        name: "Tu contenido, en piloto",
        tag: "Contenido",
        desc: "De una idea a borradores, imágenes y calendario — en tu tono y listos para revisar. El motor empuja, tú decides.",
        motif: "auto",
      },
      {
        type: "concept",
        name: "Reportes que se arman solos",
        tag: "Analítica",
        desc: "Cada lunes, el informe de la semana en tu correo desde fuentes dispersas. Sin que nadie toque una celda.",
        motif: "auto",
      },
    ],
  },
  {
    n: "03",
    title: "Desarrollo web",
    line: "Sitios y productos de punta a punta: idea, diseño, código y deploy.",
    cards: [
      {
        type: "img",
        name: "rafatrujillo.com",
        tag: "Web de artista",
        desc: "Sitio para un músico: videoclips e historias detrás de cada canción, con reproductor propio.",
        img: "/img/casos/rafa-site.jpg",
      },
      {
        type: "img",
        name: "Tejidos Pallay",
        tag: "Marca · tienda",
        desc: "Marca y tienda para un proyecto social de moda artesanal que exporta saberes ancestrales.",
        img: "/img/casos/pallay-site.jpg",
      },
      {
        type: "img",
        name: "Genflow",
        tag: "Consultora de IA",
        desc: "El sitio de mi consultora: diagnóstico, portal de clientes y un sistema de diseño propio.",
        img: "/img/casos/genflow-site.jpg",
      },
    ],
  },
];

/* ---------------- motion helpers ---------------- */

function useCardReveal(): Variants {
  const reduce = useReducedMotion();
  return {
    hidden: { opacity: 0, y: reduce ? 0 : 40, scale: reduce ? 1 : 0.97 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };
}

/* animated motifs for concept cards */
function Motif({ kind }: { kind: "agent" | "auto" }) {
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full opacity-80">
      {kind === "agent" ? (
        <g stroke="#ff3b1f" strokeWidth="0.7" fill="#ff3b1f">
          {[
            [40, 50],
            [150, 40],
            [165, 100],
            [60, 120],
            [110, 135],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <line x1="100" y1="80" x2={cx} y2={cy} opacity="0.35" />
              <motion.circle
                cx={cx}
                cy={cy}
                r="3.4"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2.2, delay: i * 0.28, repeat: Infinity }}
              />
            </g>
          ))}
          <motion.circle
            cx="100"
            cy="80"
            r="6"
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ transformOrigin: "100px 80px" }}
          />
        </g>
      ) : (
        <g stroke="#ff3b1f" strokeWidth="1.5" fill="none">
          {[40, 80, 120].map((cy, i) => (
            <motion.path
              key={i}
              d={`M -10 ${cy} C 60 ${cy - 26}, 140 ${cy + 26}, 210 ${cy}`}
              strokeDasharray="5 9"
              animate={{ strokeDashoffset: [0, -28] }}
              transition={{ duration: 1.5, delay: i * 0.25, repeat: Infinity, ease: "linear" }}
              opacity={0.55}
            />
          ))}
        </g>
      )}
    </svg>
  );
}

/* ---------------- cards ---------------- */

function CardShell({
  variants,
  children,
}: {
  variants: Variants;
  children: React.ReactNode;
}) {
  return (
    <motion.article
      variants={variants}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      data-cursor
      className="group flex h-[500px] w-[82vw] max-w-[340px] shrink-0 flex-col overflow-hidden rounded-sm border border-paper/15 bg-ink-soft"
    >
      {children}
    </motion.article>
  );
}

function ImgCard({ p, variants }: { p: Extract<Card, { type: "img" }>; variants: Variants }) {
  return (
    <CardShell variants={variants}>
      <div className="relative h-[280px] w-full overflow-hidden bg-ink">
        <img
          src={p.img}
          alt={p.name}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-soft/80 via-transparent to-transparent" />
        <span className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-ink/70 font-mono text-xs text-paper/70 backdrop-blur transition-colors group-hover:bg-amber group-hover:text-ink">
          ↗
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-amber">{p.tag}</p>
        <h4 className="font-display text-2xl uppercase leading-[0.95] tracking-wide text-paper">
          {p.name}
        </h4>
        <p className="mt-2.5 text-sm leading-snug text-paper/70">{p.desc}</p>
      </div>
    </CardShell>
  );
}

function ConceptCard({
  p,
  variants,
}: {
  p: Extract<Card, { type: "concept" }>;
  variants: Variants;
}) {
  return (
    <CardShell variants={variants}>
      <div className="grain relative h-[280px] w-full overflow-hidden bg-[radial-gradient(circle_at_70%_25%,rgba(255,59,31,0.16),transparent_62%)]">
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <Motif kind={p.motif} />
        </div>
        <span className="absolute left-4 top-4 font-mono text-[10px] uppercase tracking-[0.2em] text-amber">
          {p.motif === "agent" ? "Agente a medida" : "Automatización"}
        </span>
        <span className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-amber/40 font-mono text-xs text-amber transition-colors group-hover:bg-amber group-hover:text-ink">
          +
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-amber">{p.tag}</p>
        <h4 className="font-display text-2xl uppercase leading-[0.95] tracking-wide text-paper">
          {p.name}
        </h4>
        <p className="mt-2.5 text-sm leading-snug text-paper/70">{p.desc}</p>
      </div>
    </CardShell>
  );
}

function CatHeader({ c, variants }: { c: Cat; variants: Variants }) {
  return (
    <motion.div
      variants={variants}
      className="flex h-[500px] w-[76vw] max-w-[360px] shrink-0 flex-col justify-center pr-8"
    >
      <span className="font-display text-[clamp(4rem,9vw,7rem)] leading-none text-paper/12">
        {c.n}
      </span>
      <h3 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.4rem)] uppercase leading-[0.9] tracking-wide text-paper">
        {c.title}
      </h3>
      <p className="mt-4 max-w-xs text-base leading-relaxed text-paper/70">{c.line}</p>
      <span className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-amber">
        {c.cards.length} {c.cards.length === 1 ? "ejemplo" : "ejemplos"} →
      </span>
    </motion.div>
  );
}

/* ---------------- horizontal section ---------------- */

export default function Laboratorio() {
  const targetRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const cardReveal = useCardReveal();

  useEffect(() => {
    const calc = () => {
      if (trackRef.current)
        setDistance(Math.max(0, trackRef.current.scrollWidth - window.innerWidth));
    };
    calc();
    const t = setTimeout(calc, 400);
    window.addEventListener("resize", calc);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", calc);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  return (
    <section
      ref={targetRef}
      id="laboratorio"
      style={{ height: `calc(100vh + ${distance}px)` }}
      className="relative"
    >
      <div className="absolute inset-0 -z-[1] overflow-hidden bg-ink/82">
        <TextureVideo opacity={0.1} blend="screen" />
      </div>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="px-6 pb-6 pt-24 md:px-12">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
            [ 01 — El laboratorio ]
          </p>
          <h2 className="max-w-3xl font-display uppercase leading-[0.9] tracking-[0.01em] text-[clamp(1.8rem,5.5vw,4rem)]">
            En qué ando <span className="text-amber">experimentando</span>
          </h2>
        </div>

        <motion.div
          ref={trackRef}
          style={{ x }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={{ show: { transition: { staggerChildren: 0.07 } } }}
          className="flex items-center gap-6 px-6 will-change-transform md:px-12"
        >
          {CATS.map((c) => (
            <div key={c.n} className="flex items-center gap-6">
              <CatHeader c={c} variants={cardReveal} />
              {c.cards.map((card) =>
                card.type === "img" ? (
                  <ImgCard key={card.name} p={card} variants={cardReveal} />
                ) : (
                  <ConceptCard key={card.name} p={card} variants={cardReveal} />
                )
              )}
              <div className="h-[40vh] w-px shrink-0 bg-paper/10" />
            </div>
          ))}
          <motion.div
            variants={cardReveal}
            className="flex h-[500px] w-[70vw] max-w-[320px] shrink-0 flex-col justify-center"
          >
            <p className="font-display text-[clamp(1.6rem,4vw,2.6rem)] uppercase leading-[0.95] text-paper">
              ¿Te suena <span className="text-amber">alguno?</span>
            </p>
            <a
              href="#estrategia"
              className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-amber px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink transition-transform hover:scale-[1.04]"
            >
              Hablemos ↓
            </a>
          </motion.div>
        </motion.div>

        <div className="px-6 pt-6 md:px-12">
          <div className="h-px w-full bg-paper/10" />
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted/70">
            Desliza ↓ para recorrer →
          </p>
        </div>
      </div>
    </section>
  );
}
