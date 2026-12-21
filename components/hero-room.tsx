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
  const inviteRef = useRef<HTMLDivElement>(null);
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

        // Túnel fly-through (estilo leonardo): empuje fuerte y rápido, se disuelve.
        if (roomRef.current) {
          const rp = clamp(p / 0.46);
          roomRef.current.style.transform = `translateZ(${rp * 640}px) rotate(${rp * 46}deg) scale(${1 + rp * 1.75})`;
          roomRef.current.style.opacity = String(Math.max(0, 1 - rp * 1.3));
        }
        // El panel central se va primero.
        if (panelRef.current) {
          const pp = clamp(p / 0.3);
          panelRef.current.style.opacity = String(1 - pp);
          panelRef.current.style.transform = `translateY(${-pp * 44}px) scale(${1 - pp * 0.06})`;
          panelRef.current.style.pointerEvents = p > 0.2 ? "none" : "auto";
        }
        // Video = destello breve puente: entra tras las letras, escala y opacidad
        // evolucionan con el scroll y se desliza enseguida hacia la 2ª sección.
        // No se queda: el usuario no pasa todo el scroll viendo el video.
        if (videoWrapRef.current) {
          const vIn = clamp((p - 0.3) / 0.22);
          const vOut = clamp((p - 0.68) / 0.32);
          videoWrapRef.current.style.opacity = String(vIn * (1 - 0.45 * vOut));
          videoWrapRef.current.style.transform = `scale(${1.14 - p * 0.16})`;
        }
        // Viñeta y velo (foco del texto) se abren para dejar ver el video limpio.
        const focus = 1 - clamp((p - 0.06) / 0.3);
        if (vignetteRef.current) vignetteRef.current.style.opacity = String(focus);
        if (veilRef.current) veilRef.current.style.opacity = String(focus);

        // Texto persuasivo sobre el video: aparece con el video e invita a seguir.
        if (inviteRef.current) {
          const iIn = clamp((p - 0.34) / 0.2);
          const iOut = clamp((p - 0.78) / 0.18);
          inviteRef.current.style.opacity = String(iIn * (1 - iOut));
        }

        // El indicador de scroll inicial se va temprano (lo retoma el texto sobre el video).
        if (hintRef.current) hintRef.current.style.opacity = String(1 - clamp((p - 0.14) / 0.2));
      },
    });

    return () => st.kill();
  }, []);

  return (
    <section id="hero" ref={wrapRef} className="relative w-full" style={{ height: "120vh" }}>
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

        {/* Texto persuasivo sobre el video: gancho creativo que invita al scroll */}
        <div
          ref={inviteRef}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center"
          style={{ opacity: 0 }}
        >
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.4em] text-amber/80 sm:text-[11px]">
            [ hay mucho más abajo ]
          </p>
          <h2 className="font-display text-[2.3rem] uppercase leading-[0.92] tracking-tight text-paper sm:text-5xl md:text-6xl">
            Un mundo que se
            <br />
            <span className="text-amber">arma al bajar</span>
          </h2>
          <span className="mt-7 animate-bounce text-2xl leading-none text-paper/70">↓</span>
        </div>

        {/* Indicador de scroll inicial (estado hero, antes del video) */}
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
