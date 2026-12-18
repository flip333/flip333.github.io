"use client";

import SistemasReel from "./sistemas-reel";
import { SITE } from "@/lib/site";

const BULLETS = [
  "Desarrollo conceptual y storytelling de cada proyecto",
  "Video, ads, SEO, email y RRSS como un solo sistema",
  "Realización audiovisual propia + IA cuando suma",
];
const FORMATS = ["Estrategia", "Storytelling", "Video", "Ads", "SEO", "Email", "RRSS"];

export default function SistemasContenido() {
  return (
    <section id="sistemas-contenido" className="relative z-10">
      <div className="mx-auto max-w-[1240px] px-5 pb-6 pt-28 md:px-8">
        <div className="mb-4 flex items-center gap-4">
          <span className="h-px w-12 bg-amber" />
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-paper/60">
            Capacidad · Sistemas de contenido integrales
          </span>
        </div>
        <div className="grid gap-8 md:grid-cols-[1.1fr_1fr] md:items-end">
          <div className="overflow-hidden pb-[0.12em]">
            <h2 className="font-display text-4xl uppercase leading-[0.95] tracking-tight text-paper md:text-6xl">
              Sistemas de <span className="text-amber">contenido</span> a medida
            </h2>
          </div>
          <p className="max-w-md font-sans text-base text-paper/65">
            No todo es IA: sistemas integrales personalizados que complementan el ecosistema digital
            de cada proyecto. Detrás de cada pieza hay estrategia, desarrollo conceptual y
            storytelling — producidos con una sola estética de marca.
          </p>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {BULLETS.map((b) => (
              <li key={b} className="flex items-center gap-2 font-sans text-sm text-paper/75">
                <span className="text-amber">+</span>
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {FORMATS.map((f) => (
            <span
              key={f}
              className="glass rounded-full px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-paper/75"
            >
              {f}
            </span>
          ))}
        </div>

        {SITE.audiovisualUrl ? (
          <a
            href={SITE.audiovisualUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-paper/80 transition-colors hover:border-amber/50 hover:text-paper"
          >
            Ver portafolio audiovisual
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        ) : null}

        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-paper/35">
          Desliza para explorar la producción ↓
        </p>
      </div>

      <SistemasReel />
    </section>
  );
}
