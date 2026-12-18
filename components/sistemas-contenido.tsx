"use client";

import SistemasReel from "./sistemas-reel";

const BULLETS = [
  "Video cinematográfico con IA",
  "Ads, SEO, email y RRSS conectados",
  "Volumen sin perder calidad ni marca",
];
const FORMATS = ["Video", "Ads", "SEO", "Email", "RRSS"];

export default function SistemasContenido() {
  return (
    <section id="sistemas-contenido" className="relative z-10">
      <div className="mx-auto max-w-[1240px] px-5 pb-6 pt-28 md:px-8">
        <div className="mb-4 flex items-center gap-4">
          <span className="h-px w-12 bg-amber" />
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-paper/60">
            Capacidad · Contenido digital integral
          </span>
        </div>
        <div className="grid gap-8 md:grid-cols-[1.1fr_1fr] md:items-end">
          <div className="overflow-hidden pb-[0.12em]">
            <h2 className="font-display text-4xl uppercase leading-[0.95] tracking-tight text-paper md:text-6xl">
              Sistemas de <span className="text-amber">contenido</span> a escala
            </h2>
          </div>
          <p className="max-w-md font-sans text-base text-paper/65">
            No solo video: sistemas integrales de contenido digital —video, ads, SEO, email y
            redes— producidos en volumen con una sola estética de marca, para cualquier proyecto.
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

        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.3em] text-paper/35">
          Desliza para explorar la producción ↓
        </p>
      </div>

      <SistemasReel />
    </section>
  );
}
