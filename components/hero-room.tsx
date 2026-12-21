"use client";

import { useEffect, useMemo, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LightTrails from "./light-trails";

const AMBER = "#ff7a18";
const CYAN = "#ff9e3d";

const WORDS = [
  "ENTRE", "DASHBOARDS", "PROMPTS", "UN MUNDO", "POSIBILIDADES",
  "CINE", "DATA", "IA", "SISTEMAS", "ESTRATEGIA", "FLUJOS", "AUTOMATIZACIÓN",
];

const W = 1880;
const H = 1094;
const CX = W / 2;
const CY = H / 2;

type Label = { x: number; y: number; word: string; fs: number; rot: number; color: string; op: number };

/** Túnel de palabras en perspectiva de un punto (vanishing al centro). */
function buildLabels(): Label[] {
  const labels: Label[] = [];
  let idx = 0;
  const RINGS = 6;
  for (let k = 0; k < RINGS; k++) {
    const r = Math.pow(0.58, k); // cada anillo se acerca al punto de fuga
    const halfW = (W / 2) * r;
    const halfH = (H / 2) * r;
    const fs = H * r * 0.135;
    if (fs < 9) continue;
    const op = Math.min(1, 0.35 + r * 0.9); // los lejanos más tenues
    const push = (x: number, y: number, rot: number, color: string) => {
      labels.push({ x, y, word: WORDS[idx++ % WORDS.length], fs, rot, color, op });
    };
    push(CX, CY - halfH + fs * 0.56, 0, AMBER); // techo
    push(CX, CY + halfH - fs * 0.56, 0, AMBER); // piso
    push(CX - halfW + fs * 0.56, CY, -90, CYAN); // pared izq
    push(CX + halfW - fs * 0.56, CY, 90, CYAN); // pared der
  }
  return labels;
}

function RoomSVG() {
  const labels = useMemo(buildLabels, []);
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      style={{ fontFamily: "var(--font-anton), sans-serif" }}
    >
      {/* líneas de fuga del "cuarto" */}
      <g stroke={AMBER} strokeOpacity="0.14" strokeWidth="1.5">
        <line x1="0" y1="0" x2={CX} y2={CY} />
        <line x1={W} y1="0" x2={CX} y2={CY} />
        <line x1="0" y1={H} x2={CX} y2={CY} />
        <line x1={W} y1={H} x2={CX} y2={CY} />
      </g>
      {labels.map((l, i) => (
        <text
          key={i}
          x={l.x}
          y={l.y}
          fill={l.color}
          fillOpacity={l.op}
          fontSize={l.fs}
          textAnchor="middle"
          dominantBaseline="middle"
          transform={l.rot ? `rotate(${l.rot} ${l.x} ${l.y})` : undefined}
          style={{ letterSpacing: "-0.02em" }}
        >
          {l.word}
        </text>
      ))}
    </svg>
  );
}

export default function HeroRoom() {
  const wrapRef = useRef<HTMLElement>(null);
  const roomRef = useRef<HTMLDivElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const vidRef = useRef<HTMLVideoElement>(null);
  const vignetteRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    vidRef.current?.play?.().catch(() => {});

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !wrapRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

    const st = ScrollTrigger.create({
      trigger: wrapRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;

        // El cuarto (hero) sale rápido: entra + gira + escala + disuelve.
        if (roomRef.current) {
          const rp = clamp(p / 0.38);
          roomRef.current.style.transform = `translateZ(${rp * 520}px) rotate(${rp * 42}deg) scale(${1 + rp * 1.4})`;
          roomRef.current.style.opacity = String(Math.max(0, 1 - rp * 1.25));
        }
        // El panel central se va antes que nada.
        if (panelRef.current) {
          const pp = clamp(p / 0.24);
          panelRef.current.style.opacity = String(1 - pp);
          panelRef.current.style.transform = `translateY(${-pp * 42}px) scale(${1 - pp * 0.06})`;
          panelRef.current.style.pointerEvents = p > 0.16 ? "none" : "auto";
        }
        // Mini-transición en video: entra apenas se van las letras, su escala y
        // opacidad EVOLUCIONAN con el scroll y hacia el final se atenúa suave
        // (sin negro pleno) para deslizarse hacia la 2ª sección. Es breve: no
        // hay un segmento muerto en negro, se entiende que hay que seguir bajando.
        if (videoWrapRef.current) {
          const vIn = clamp((p - 0.06) / 0.3);        // entra
          const vFade = clamp((p - 0.72) / 0.28);     // se atenúa hacia la 2ª sección
          videoWrapRef.current.style.opacity = String(vIn * (1 - 0.55 * vFade));
          videoWrapRef.current.style.transform = `scale(${1.12 - p * 0.18})`;
        }
        // Viñeta y velo (foco del texto) se abren para dejar ver el video limpio.
        const focus = 1 - clamp((p - 0.08) / 0.34);
        if (vignetteRef.current) vignetteRef.current.style.opacity = String(focus);
        if (veilRef.current) veilRef.current.style.opacity = String(focus);

        // El indicador de scroll se mantiene durante casi toda la transición.
        if (hintRef.current) hintRef.current.style.opacity = String(1 - clamp((p - 0.8) / 0.2));
      },
    });

    return () => st.kill();
  }, []);

  return (
    <section id="hero" ref={wrapRef} className="relative w-full" style={{ height: "130vh" }}>
      <div
        className="sticky top-0 h-screen w-full overflow-hidden bg-ink"
        style={{ perspective: "1000px", perspectiveOrigin: "50% 50%" }}
      >
        {/* Estelas de luz naranja de fondo */}
        <LightTrails variant="hero" className="z-0" />

        {/* Puente en video: se revela mientras el hero se disuelve */}
        <div
          ref={videoWrapRef}
          className="absolute inset-0 z-[1] will-change-transform"
          style={{ opacity: 0 }}
        >
          <video
            ref={vidRef}
            src="/video/hero-transition.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="h-full w-full object-cover"
          />
          {/* fundidos para unir con el negro del hero (arriba) y la sección (abajo) */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink" />
        </div>

        {/* Room (arte plano con perspectiva) */}
        <div
          ref={roomRef}
          className="hero-room absolute inset-0 z-[2] will-change-transform"
          style={{ transformStyle: "preserve-3d", filter: "drop-shadow(0 0 10px rgba(255,122,24,0.25))" }}
        >
          <RoomSVG />
        </div>

        {/* Viñeta para foco central */}
        <div
          ref={vignetteRef}
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              "radial-gradient(52% 50% at 50% 50%, rgba(5,5,5,0.86) 0%, rgba(5,5,5,0.55) 42%, rgba(5,5,5,0) 72%)",
          }}
        />
        {/* Velo extra solo en móvil: da aire al texto central sobre el fondo cinético */}
        <div ref={veilRef} className="pointer-events-none absolute inset-0 z-10 bg-ink/72 sm:hidden" />

        {/* Panel central */}
        <div className="absolute inset-0 z-20 flex items-center justify-center px-6">
          <div ref={panelRef} className="w-full max-w-xl text-center will-change-transform">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.28em] text-paper/60 sm:mb-5 sm:text-[11px] sm:tracking-[0.3em]">
              Un mundo de posibilidades
            </p>
            <h1 className="font-display text-[2.6rem] uppercase leading-[0.95] tracking-tight text-paper sm:text-6xl sm:leading-[0.92] md:text-7xl">
              Entre cámaras,
              <br />
              <span className="text-amber">dashboards</span> y{" "}
              <span className="text-signal">prompts</span>
            </h1>
            <p className="mx-auto mt-5 max-w-md font-sans text-[15px] leading-relaxed text-paper/75 sm:mt-6 sm:text-base">
              Ecosistemas digitales donde la historia, los datos y la IA trabajan
              juntos — para que las ideas funcionen, crezcan y se adapten.
            </p>
            <div className="mt-8 flex items-center justify-center gap-3">
              <a
                href="#territorios"
                className="rounded-full bg-amber px-6 py-3 font-sans text-sm font-semibold text-ink transition-transform hover:scale-[1.04]"
              >
                Entra al mundo →
              </a>
              <a
                href="#casos"
                className="rounded-full border border-paper/25 px-6 py-3 font-sans text-sm font-medium text-paper transition-colors hover:border-signal hover:text-signal"
              >
                Ver trabajo
              </a>
            </div>
          </div>
        </div>

        {/* Scroll hint: visible durante la transición para invitar a seguir bajando */}
        <div ref={hintRef} className="pointer-events-none absolute inset-x-0 bottom-6 z-30 flex flex-col items-center gap-1.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/55">
            Sigue bajando
          </span>
          <span className="animate-bounce text-base leading-none text-paper/55">↓</span>
        </div>
      </div>
    </section>
  );
}
