"use client";

import { useState } from "react";

type Brand = { name: string; slug: string; logo?: string; mark?: boolean };

// Logos reales opcionales: deja un PNG/SVG con FONDO TRANSPARENTE en
// /public/img/marcas/<slug>.png|svg y añade `logo: "/img/marcas/<slug>.png"`.
// Se renderizan en blanco monocromo para que todos luzcan consistentes sobre
// el fondo oscuro. Si falta (o se ve mal), cae al wordmark tipográfico.
const MARCAS: Brand[] = [
  { name: "MinTIC", slug: "mintic", logo: "/img/marcas/mintic.png" },
  { name: "Rafa Trujillo", slug: "rafa-trujillo" },
  { name: "Western Union", slug: "western-union", logo: "/img/marcas/western-union.svg", mark: true },
  { name: "PNUD", slug: "pnud", logo: "/img/marcas/pnud.svg", mark: true },
  { name: "USAID", slug: "usaid", logo: "/img/marcas/usaid.png" },
  { name: "El Mueble Suizo Juniors", slug: "mueble-suizo", logo: "/img/marcas/mueble-suizo.png" },
  { name: "BeBaby", slug: "bebaby", logo: "/img/marcas/bebaby.png" },
  { name: "Servientrega", slug: "servientrega", logo: "/img/marcas/servientrega.png" },
  { name: "Tejidos Pallay", slug: "tejidos-pallay", logo: "/img/marcas/tejidos-pallay.png" },
  { name: "Centro VW", slug: "centro-vw", logo: "/img/marcas/centro-vw.svg", mark: true },
  { name: "Fundalectura", slug: "fundalectura", logo: "/img/marcas/fundalectura.png" },
  { name: "Gato Dumas", slug: "gato-dumas", logo: "/img/marcas/gato-dumas.png" },
  { name: "Utadeo", slug: "utadeo", logo: "/img/marcas/utadeo.svg" },
];

function Chip({ b }: { b: Brand }) {
  const [failed, setFailed] = useState(false);
  const showLogo = b.logo && !failed;
  return (
    <div className="group/chip mx-3 flex h-16 min-w-[170px] shrink-0 items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-8 backdrop-blur-sm transition-all duration-300 hover:border-amber/40 hover:bg-white/[0.06] md:h-[78px] md:min-w-[200px]">
      {showLogo && b.mark && (
        <img
          src={b.logo}
          alt=""
          aria-hidden
          onError={() => setFailed(true)}
          className="h-6 w-6 shrink-0 object-contain opacity-55 brightness-0 invert transition-opacity duration-300 group-hover/chip:opacity-95 md:h-7 md:w-7"
        />
      )}
      {showLogo && !b.mark ? (
        <img
          src={b.logo}
          alt={b.name}
          onError={() => setFailed(true)}
          className="h-7 w-auto max-w-[140px] object-contain opacity-55 brightness-0 invert transition-opacity duration-300 group-hover/chip:opacity-95 md:h-8"
        />
      ) : (
        <span className="whitespace-nowrap font-display text-lg uppercase tracking-tight text-paper/55 transition-colors duration-300 group-hover/chip:text-paper md:text-xl">
          {b.name}
        </span>
      )}
    </div>
  );
}

function Row({ reverse = false }: { reverse?: boolean }) {
  const items = [...MARCAS, ...MARCAS];
  return (
    <div className={`marquee-track ${reverse ? "reverse" : ""}`}>
      {items.map((m, i) => (
        <Chip key={`${m.slug}-${i}`} b={m} />
      ))}
    </div>
  );
}

export default function MarqueeMarcas() {
  return (
    <section id="marcas" className="relative z-10 overflow-hidden py-20">
      <div className="relative z-10 mb-10 px-5 md:px-8">
        <div className="flex items-center gap-4">
          <span className="h-px w-12 bg-amber" />
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-paper/50">
            Confianza · Trayectoria
          </span>
        </div>
        <h2 className="mt-4 max-w-3xl font-display text-3xl uppercase leading-[0.95] tracking-tight text-paper md:text-5xl">
          La oportunidad de trabajar con{" "}
          <span className="text-amber">marcas e instituciones</span> como:
        </h2>
      </div>
      <div className="relative z-10 flex flex-col gap-5">
        <Row />
        <Row reverse />
      </div>
      {/* difuminado lateral para fundir con el fondo */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-24 bg-gradient-to-r from-ink to-transparent md:w-40" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-24 bg-gradient-to-l from-ink to-transparent md:w-40" />
    </section>
  );
}
