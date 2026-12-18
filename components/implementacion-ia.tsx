"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import OficinaLive from "./oficina-live";

export default function ImplementacionIA() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".ia-kicker", {
        opacity: 0, y: 24, ease: "none",
        scrollTrigger: { trigger: ".ia-head", start: "top 88%", end: "top 60%", scrub: true },
      });
      gsap.from(".ia-line", {
        yPercent: 115, ease: "none",
        scrollTrigger: { trigger: ".ia-head", start: "top 82%", end: "top 42%", scrub: true },
      });
      gsap.from(".ia-oficina", {
        y: 70, opacity: 0, ease: "none",
        scrollTrigger: { trigger: ".ia-oficina", start: "top 88%", end: "top 55%", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="ia" ref={root} className="relative z-10 overflow-hidden px-5 py-28 md:px-8">
      <div className="relative z-10 mx-auto max-w-[1240px]">
        <div className="ia-head">
          <div className="ia-kicker mb-4 flex items-center gap-4">
            <span className="h-px w-12 bg-amber" />
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-paper/60">
              Implementación IA
            </span>
          </div>
          <div className="overflow-hidden pb-[0.12em]">
            <h2 className="ia-line max-w-3xl font-display text-4xl uppercase leading-[0.95] tracking-tight text-paper md:text-6xl">
              Sistemas de IA <span className="text-amber">a la medida</span>, ya{" "}
              <span className="text-signal">en operación</span>
            </h2>
          </div>
          <p className="mt-5 max-w-xl font-sans text-base text-paper/60">
            No son experimentos: sistemas de IA personalizados, ya implementados y trabajando todos
            los días. Dos frentes reales: agentes que operan solos y sistemas de contenido digital
            multiformato a escala.
          </p>
        </div>

        <div className="ia-oficina mt-16">
          <OficinaLive />
        </div>
      </div>
    </section>
  );
}
