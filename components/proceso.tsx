"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const STEPS = [
  { no: "01", title: "Entender", items: ["Investigación de mercado", "Audiencia y objetivos", "Datos que deciden"] },
  { no: "02", title: "Diseñar", items: ["Narrativa y marca", "Ecosistema y web", "Contenido con IA"] },
  { no: "03", title: "Automatizar y medir", items: ["Flujos que corren solos", "Dashboards de control", "Iterar y escalar"] },
];

export default function Proceso() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !root.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".proc-head", {
        yPercent: 40, opacity: 0, ease: "none",
        scrollTrigger: { trigger: ".proc-head", start: "top 85%", end: "top 45%", scrub: true },
      });
      gsap.from(".proc-line", {
        scaleX: 0, transformOrigin: "left", ease: "none",
        scrollTrigger: { trigger: ".proc-grid", start: "top 80%", end: "bottom 60%", scrub: true },
      });
      gsap.from(".proc-step", {
        y: 70, opacity: 0, stagger: 0.15, ease: "none",
        scrollTrigger: { trigger: ".proc-grid", start: "top 82%", end: "bottom 55%", scrub: true },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="proceso" ref={root} className="relative z-10 overflow-hidden px-5 py-28 md:px-8">
      <div className="relative z-10 mx-auto max-w-[1240px]">
        <div className="proc-head">
          <div className="mb-4 flex items-center gap-4">
            <span className="h-px w-12 bg-signal" />
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-paper/60">
              Cómo se construye
            </span>
          </div>
          <h2 className="max-w-3xl font-display text-4xl uppercase leading-[0.95] tracking-tight text-paper md:text-6xl">
            De la idea al sistema <span className="text-amber">que crece</span>
          </h2>
        </div>

        <div className="proc-grid relative mt-16">
          <span className="proc-line absolute left-0 top-6 hidden h-px w-full bg-gradient-to-r from-amber via-signal to-transparent md:block" />
          <div className="grid gap-10 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.no} className="proc-step relative">
                <div className="mb-6 flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-amber/60 font-display text-lg text-amber">
                    {s.no}
                  </span>
                </div>
                <h3 className="font-display text-2xl uppercase leading-none tracking-tight text-paper">
                  {s.title}
                </h3>
                <ul className="mt-5 flex flex-col gap-3">
                  {s.items.map((it) => (
                    <li key={it} className="flex items-center gap-3 font-sans text-sm text-paper/75">
                      <span className="text-signal">✓</span>
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
