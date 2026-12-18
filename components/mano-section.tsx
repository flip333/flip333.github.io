"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import Image from "next/image";

const Poster = () => (
  <div className="relative h-full w-full">
    <Image
      src="/img/world/dzp-mano-02.jpg"
      alt=""
      fill
      className="object-contain opacity-80"
      sizes="60vw"
    />
  </div>
);

const ManoScene = dynamic(() => import("@/components/mano-scene"), {
  ssr: false,
  loading: () => <Poster />,
});

export default function ManoSection() {
  const ref = useRef<HTMLElement>(null);
  const progress = useRef(0);

  useEffect(() => {
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const scrolled = Math.min(total, Math.max(0, -rect.top));
      progress.current = total > 0 ? scrolled / total : 0;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section
      id="hago"
      ref={ref}
      className="relative h-[260vh] border-t border-white/10"
    >
      <div className="grain sticky top-0 h-screen overflow-hidden bg-ink">
        <div className="absolute inset-0 z-0">
          <ManoScene progress={progress} />
        </div>

        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between px-6 py-16 md:px-12">
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-muted">
              [ 01 — Lo que hago ]
            </p>
            <h2 className="max-w-2xl font-display uppercase leading-[0.9] tracking-[0.01em] text-[clamp(2.2rem,8vw,6.5rem)]">
              Llevo las ideas <span className="text-amber">a lo real</span>
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/70 md:text-base">
              Pienso, diseño y construyo — de la estrategia al código. Baja y mira
              cómo una idea toma forma.
            </p>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
            <span className="text-amber">↓</span>&nbsp; baja para verlo
          </p>
        </div>
      </div>
    </section>
  );
}
