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
  const panelRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !wrapRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const st = ScrollTrigger.create({
      trigger: wrapRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        if (roomRef.current) {
          // misma receta que leonardo: entrar + girar + escalar + disolver
          roomRef.current.style.transform = `translateZ(${p * 560}px) rotate(${p * 45}deg) scale(${1 + p * 1.5})`;
          roomRef.current.style.opacity = String(Math.max(0, 1 - p * 1.15));
        }
        if (panelRef.current) {
          panelRef.current.style.opacity = String(Math.max(0, 1 - p * 2.4));
          panelRef.current.style.transform = `translateY(${-p * 40}px) scale(${1 - p * 0.06})`;
          panelRef.current.style.pointerEvents = p > 0.35 ? "none" : "auto";
        }
        if (hintRef.current) hintRef.current.style.opacity = String(Math.max(0, 1 - p * 4));
      },
    });

    return () => st.kill();
  }, []);

  return (
    <section id="hero" ref={wrapRef} className="relative w-full" style={{ height: "220vh" }}>
      <div
        className="sticky top-0 h-screen w-full overflow-hidden bg-ink"
        style={{ perspective: "1000px", perspectiveOrigin: "50% 50%" }}
      >
        {/* Estelas de luz naranja de fondo */}
        <LightTrails variant="hero" className="z-0" />

        {/* Room (arte plano con perspectiva) */}
        <div
          ref={roomRef}
          className="hero-room absolute inset-0 will-change-transform"
          style={{ transformStyle: "preserve-3d", filter: "drop-shadow(0 0 10px rgba(255,122,24,0.25))" }}
        >
          <RoomSVG />
        </div>

        {/* Viñeta para foco central */}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              "radial-gradient(52% 50% at 50% 50%, rgba(5,5,5,0.86) 0%, rgba(5,5,5,0.55) 42%, rgba(5,5,5,0) 72%)",
          }}
        />
        {/* Velo extra solo en móvil: da aire al texto central sobre el fondo cinético */}
        <div className="pointer-events-none absolute inset-0 z-10 bg-ink/72 sm:hidden" />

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

        {/* Scroll hint */}
        <div ref={hintRef} className="absolute inset-x-0 bottom-6 z-20 flex justify-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/40">
            Scroll para entrar
          </span>
        </div>
      </div>
    </section>
  );
}
