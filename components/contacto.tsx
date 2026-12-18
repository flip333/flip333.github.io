"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE } from "@/lib/site";

const WHATSAPP = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
  "Hola Santiago, vi tu portafolio y me gustaría que trabajemos juntos."
)}`;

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
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              const x = (e.clientX - r.left - r.width / 2) * 0.3;
              const y = (e.clientY - r.top - r.height / 2) * 0.4;
              e.currentTarget.style.transform = `translate(${x}px, ${y}px) scale(1.04)`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "";
            }}
            className="inline-flex items-center gap-2 rounded-full bg-amber px-7 py-4 font-sans text-base font-semibold text-ink shadow-[0_18px_50px_-14px_rgba(255,122,24,0.6)] transition-transform duration-200 ease-out will-change-transform"
          >
            <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5" fill="currentColor">
              <path d="M12.04 2c-5.46 0-9.9 4.44-9.9 9.9 0 1.75.46 3.45 1.32 4.95L2 22l5.3-1.38a9.9 9.9 0 0 0 4.74 1.2h.004c5.46 0 9.9-4.44 9.9-9.9 0-2.64-1.03-5.13-2.9-7A9.82 9.82 0 0 0 12.04 2Zm0 1.8c2.16 0 4.18.84 5.71 2.37a8.03 8.03 0 0 1 2.37 5.71c0 4.46-3.63 8.1-8.1 8.1-1.46 0-2.9-.4-4.15-1.14l-.3-.18-3.14.82.84-3.06-.2-.31a8.05 8.05 0 0 1-1.25-4.33c0-4.46 3.63-8.1 8.1-8.1Zm4.66 10.13c-.26-.13-1.5-.74-1.74-.82-.23-.09-.4-.13-.57.13-.17.26-.65.82-.8.99-.15.17-.3.19-.55.06-.26-.13-1.08-.4-2.06-1.27-.76-.68-1.27-1.52-1.42-1.78-.15-.26-.02-.4.11-.53.12-.12.26-.3.39-.46.13-.15.17-.26.26-.43.09-.17.04-.32-.02-.45-.06-.13-.57-1.38-.78-1.89-.21-.5-.42-.43-.57-.44l-.49-.01c-.17 0-.45.06-.68.32-.23.26-.89.87-.89 2.12 0 1.25.91 2.46 1.04 2.63.13.17 1.79 2.74 4.35 3.84.61.26 1.08.42 1.45.54.61.19 1.16.17 1.6.1.49-.07 1.5-.61 1.71-1.2.21-.59.21-1.1.15-1.2-.06-.11-.23-.17-.49-.3Z" />
            </svg>
            Escríbeme por WhatsApp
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
          <span className="max-w-md font-mono text-[11px] leading-relaxed tracking-[0.08em] text-paper/40 md:text-right">
            Marcas, logos y proyectos con fines de portafolio · Desarrollado por Santiago Muñoz
          </span>
        </footer>
      </div>
    </section>
  );
}
