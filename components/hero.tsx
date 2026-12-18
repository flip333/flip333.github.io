"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { EASE, stagger, kLine } from "@/lib/motion";
import Magnetic from "@/components/magnetic";
import StatusBar from "@/components/status-bar";

const HEAD = ["PIENSO LA", "ESTRATEGIA", "Y TAMBIÉN", "LA CONSTRUYO"];

const Poster = () => (
  <div className="relative h-full w-full">
    <Image
      src="/img/world/dzp-busto-01.jpg"
      alt=""
      fill
      priority
      sizes="(max-width: 768px) 100vw, 56vw"
      className="object-cover object-top opacity-60 md:opacity-95"
    />
  </div>
);

const BustoScene = dynamic(() => import("@/components/busto-scene"), {
  ssr: false,
  loading: () => <Poster />,
});

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const progress = useRef(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  useEffect(() => {
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height || 1;
      progress.current = Math.min(1, Math.max(0, -rect.top / total));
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
      ref={ref}
      className="grain relative flex min-h-[100svh] flex-col overflow-hidden bg-ink"
    >
      {/* Busto 3D (halftone) */}
      <div className="absolute inset-y-0 right-0 z-0 w-full md:w-[56%]">
        <div className="relative h-full w-full">
          <BustoScene progress={progress} />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/55 to-ink/10 md:via-ink/25 md:to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/30" />
        </div>
      </div>

      {/* Etiqueta esquina (DZP) */}
      <div className="pointer-events-none absolute right-6 top-24 z-10 hidden text-right font-mono text-[10px] uppercase leading-relaxed tracking-[0.25em] text-muted md:block">
        <span className="text-amber">#</span>creado para crear
        <br />
        Est. 2026 — Bogotá
      </div>

      {/* Contenido */}
      <motion.div
        style={reduce ? undefined : { y: textY }}
        className="relative z-10 flex flex-1 flex-col justify-center px-6 pt-24 md:px-12"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-muted"
        >
          <span className="text-amber">●</span>&nbsp;&nbsp;Estrategia digital · IA · Contenido · Desarrollo
        </motion.p>

        <motion.h1
          variants={stagger(0.1, 0.25)}
          initial="hidden"
          animate="show"
          className="font-display uppercase leading-[0.86] tracking-[0.005em] text-[clamp(2.6rem,10vw,9rem)]"
        >
          {HEAD.map((line) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span variants={kLine} className="block">
                {line === "LA CONSTRUYO" ? (
                  <span className="text-amber">{line}</span>
                ) : (
                  line
                )}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.0, ease: EASE }}
          className="mt-8 max-w-md text-base leading-relaxed text-paper/80 md:text-lg"
        >
          Vengo del cine y la televisión, estudié contenidos digitales y ahora me
          la paso construyendo con IA y automatización. Un perfil que une
          estrategia, contenido y código — y busca el equipo donde eso sume.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2, ease: EASE }}
          className="mt-10 flex flex-wrap items-center gap-6"
        >
          <Magnetic>
            <a
              href="#aporto"
              className="group inline-flex items-center gap-3 rounded-full bg-amber px-7 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-ink"
            >
              Conóceme
              <span className="transition-transform group-hover:translate-y-1">↓</span>
            </a>
          </Magnetic>
          <a
            href="#contacto"
            className="font-mono text-xs uppercase tracking-[0.2em] text-muted underline-offset-4 hover:text-paper hover:underline"
          >
            Hablemos
          </a>
        </motion.div>
      </motion.div>

      <div className="relative z-10">
        <StatusBar />
      </div>
    </section>
  );
}
