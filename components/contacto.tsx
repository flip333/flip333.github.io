"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const LINKS = [
  { label: "LinkedIn", href: "https://linkedin.com/in/santiago-muñoz-digital" },
  { label: "Behance", href: "https://behance.net/flipa1" },
  { label: "CV (PDF)", href: "/cv-santiago-munoz.pdf" },
];

export default function Contacto() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".cta-line", {
        yPercent: 60, opacity: 0, stagger: 0.12, ease: "none",
        scrollTrigger: { trigger: ".cta-line", start: "top 90%", end: "top 50%", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contacto" ref={root} className="relative z-10 overflow-hidden px-5 pb-16 pt-28 md:px-8">
      <div className="relative z-10 mx-auto max-w-[1240px]">
        <div className="mb-4 flex items-center gap-4">
          <span className="h-px w-12 bg-amber" />
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-paper/60">
            Contacto
          </span>
        </div>

        <h2 className="max-w-4xl font-display text-5xl uppercase leading-[0.98] tracking-tight text-paper md:text-8xl">
          <span className="block overflow-hidden pb-[0.14em]">
            <span className="cta-line block">¿Trabajamos</span>
          </span>
          <span className="block overflow-hidden pb-[0.14em]">
            <span className="cta-line block">
              <span className="text-amber">juntos</span>?
            </span>
          </span>
        </h2>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="mailto:santiago.digital333@gmail.com"
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              const x = (e.clientX - r.left - r.width / 2) * 0.3;
              const y = (e.clientY - r.top - r.height / 2) * 0.4;
              e.currentTarget.style.transform = `translate(${x}px, ${y}px) scale(1.04)`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "";
            }}
            className="rounded-full bg-amber px-7 py-4 font-sans text-base font-semibold text-ink shadow-[0_18px_50px_-14px_rgba(255,122,24,0.6)] transition-transform duration-200 ease-out will-change-transform"
          >
            Escríbeme →
          </a>
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="glass rounded-full px-7 py-4 font-sans text-base text-paper transition-all hover:-translate-y-0.5 hover:text-amber"
            >
              {l.label}
            </a>
          ))}
        </div>

        <footer className="mt-28 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center">
          <span className="font-display text-lg uppercase tracking-wide text-paper">
            Santiago Muñoz<span className="text-amber">.</span>
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-paper/40">
            Entre cámaras, dashboards y prompts · Bogotá © 2026
          </span>
        </footer>
      </div>
    </section>
  );
}
