"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Puente en video entre el Hero y el segundo segmento (Territorios).
 * El video se reproduce solo (muted loop) y el scroll controla su entrada/salida
 * con un push-in 3D, fundiéndose desde el negro del hero hacia el negro de la
 * siguiente sección para que no se sienta un corte.
 */
export default function HeroTransition() {
  const wrap = useRef<HTMLElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = vid.current;
    v?.play?.().catch(() => {});

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !wrap.current || !inner.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const st = ScrollTrigger.create({
      trigger: wrap.current,
      start: "top bottom",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress; // 0 → 1 mientras la sección cruza el viewport
        const op = p < 0.5 ? Math.min(1, p * 3) : Math.max(0, 1 - (p - 0.58) * 3);
        const el = inner.current!;
        el.style.opacity = String(op);
        el.style.transform = `scale(${1.14 - p * 0.2})`;
      },
    });

    return () => st.kill();
  }, []);

  return (
    <section ref={wrap} className="relative bg-ink" style={{ height: "170vh" }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div ref={inner} className="absolute inset-0 will-change-transform" style={{ opacity: 0 }}>
          <video
            ref={vid}
            src="/video/hero-transition.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="h-full w-full object-cover"
          />
          {/* fundidos para unir con el negro del hero (arriba) y la sección (abajo) */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/50 via-transparent to-ink" />
        </div>
      </div>
    </section>
  );
}
