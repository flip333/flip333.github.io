"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import TextureVideo from "@/components/texture-video";

type Flujo = { name: string; cat: string; desc: string };

/* Flujos y plantillas reales — base que ya hemos usado y adapto a cada caso.
   Incluye lo que hoy mueve la aguja: agentes de voz, MCP/computer-use, UGC con IA. */
const FLUJOS: Flujo[] = [
  { name: "Agente de ventas IA", cat: "Ventas", desc: "Califica, responde y agenda, sincronizado con tu CRM." },
  { name: "Agente de voz IA", cat: "Voz", desc: "Atiende llamadas, agenda y responde en tiempo real." },
  { name: "Agente con MCP / computer-use", cat: "Agentes", desc: "Opera tus herramientas como lo haría una persona." },
  { name: "RAG corporativo", cat: "Conocimiento", desc: "Chat seguro sobre tus PDFs y hojas de cálculo." },
  { name: "UGC y avatares con IA", cat: "Video", desc: "Portavoces y anuncios en video sin tener que rodar." },
  { name: "Anuncios generativos a escala", cat: "Paid media", desc: "Decenas de variaciones de creativos para testear pauta." },
  { name: "Motor de contenido social", cat: "Marketing", desc: "De tendencias a borradores on-brand en minutos." },
  { name: "Scraper de mercado", cat: "Datos", desc: "Rastreo de precios de la competencia directo a Sheets." },
  { name: "Automatizaciones n8n / Make", cat: "Flujos", desc: "Conecta tus apps y automatiza procesos sin código." },
  { name: "Clonación de voz y doblaje", cat: "Audio", desc: "Locuciones y doblaje multiidioma en tu propia voz." },
  { name: "Copiloto interno", cat: "Adopción", desc: "Resuelve dudas de procesos sin escalar a soporte." },
  { name: "Dashboard KPI automático", cat: "Analítica", desc: "Reportes en vivo desde fuentes fragmentadas." },
  { name: "Triaje de soporte IA", cat: "Soporte", desc: "Clasifica tickets y redacta borradores de respuesta." },
  { name: "Biblioteca de prompts", cat: "Documentación", desc: "Prompts maestros versionados para todo el equipo." },
  { name: "Postproducción por guion", cat: "Audiovisual", desc: "Transcribe, ordena clips y corta silencios para Premiere." },
];

function useReveal(): Variants {
  const reduce = useReducedMotion();
  return {
    hidden: { opacity: 0, y: reduce ? 0 : 26 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
  };
}

export default function Procesos() {
  const reveal = useReveal();
  return (
    <section className="relative px-6 py-24 md:px-12 md:py-32">
      <div className="absolute inset-0 -z-[1] overflow-hidden bg-ink/90">
        <TextureVideo opacity={0.1} blend="screen" />
      </div>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-12%" }}
        variants={{ show: { transition: { staggerChildren: 0.06 } } }}
        className="mx-auto max-w-6xl"
      >
        <motion.p variants={reveal} className="mb-5 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
          [ 02 — Procesos & plantillas ]
        </motion.p>
        <motion.h2
          variants={reveal}
          className="max-w-3xl font-display uppercase leading-[0.9] tracking-[0.01em] text-[clamp(2rem,6vw,5rem)]"
        >
          No parto de cero: <span className="text-amber">lo adapto a tu caso</span>
        </motion.h2>
        <motion.p variants={reveal} className="mt-6 max-w-xl text-base leading-relaxed text-paper/70">
          Flujos que ya operan en proyectos reales, más lo que hoy está marcando la
          diferencia. Los uso como base y los rediseño sobre tu proceso — no como una
          plantilla tal cual.
        </motion.p>

        <div className="mt-12 grid gap-px overflow-hidden rounded-sm border border-paper/12 bg-paper/12 sm:grid-cols-2 lg:grid-cols-3">
          {FLUJOS.map((f) => (
            <motion.article
              key={f.name}
              variants={reveal}
              className="group relative bg-ink p-6 transition-colors hover:bg-ink-soft"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber">
                  + conectores
                </span>
                <span className="font-mono text-[10px] text-paper/30 transition-colors group-hover:text-amber">
                  ↗
                </span>
              </div>
              <h3 className="font-display text-xl uppercase leading-[0.95] tracking-wide text-paper transition-colors group-hover:text-amber">
                {f.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-paper/65">{f.desc}</p>
              <span className="mt-5 inline-block rounded-full border border-paper/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-paper/60">
                {f.cat}
              </span>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
