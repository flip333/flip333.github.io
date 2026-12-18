"use client";

import { motion } from "framer-motion";
import { reveal, blurIn } from "@/lib/motion";

export default function Audiovisual() {
  return (
    <section className="grain relative border-t border-white/10 px-6 py-28 md:px-12 md:py-36">
      <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <motion.p
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-15%" }}
            className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-muted"
          >
            [ 03 — Contenido integral ]
          </motion.p>

          <motion.h2
            variants={blurIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-15%" }}
            className="font-display uppercase leading-[0.92] tracking-[0.01em] text-[clamp(2rem,6.5vw,5rem)]"
          >
            Contenido que <span className="text-amber">construye marca</span>
          </motion.h2>

          <motion.p
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-15%" }}
            className="mt-6 text-base leading-relaxed text-paper/75 md:text-lg"
          >
            Vengo del cine y la televisión, y me gusta llevar esa mirada a
            sistemas de contenido más completos: estrategia, producción
            audiovisual y marca trabajando juntas. Del guion a la pieza, y de la
            pieza al sistema que la mueve.
          </motion.p>
        </div>

        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-15%" }}
          className="flex shrink-0 flex-col gap-3"
        >
          <a
            href="https://www.behance.net/flipa1"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-between gap-6 rounded-full bg-amber px-7 py-4 font-mono text-xs uppercase tracking-[0.16em] text-ink"
          >
            Ver el lado audiovisual
            <span className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
          </a>
          <a
            href="#contacto"
            className="group inline-flex items-center justify-between gap-6 rounded-full border border-paper/25 px-7 py-4 font-mono text-xs uppercase tracking-[0.16em] text-paper hover:border-amber hover:text-amber"
          >
            Hablemos de tu contenido
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
