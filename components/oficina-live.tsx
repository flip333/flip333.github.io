"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Tier = "near" | "far";
type Agent = {
  slug: string;
  role: string;
  task: string;
  tier: Tier;
  x: number; // % horizontal
  color: string;
};

// Santiago en primer plano (tú) + 10 agentes detrás, con profundidad.
const AGENTS: Agent[] = [
  // fila cercana (flanquean a Santiago)
  { slug: "lider", role: "Community manager", task: "Programa, publica y responde en redes", tier: "near", x: 9, color: "#ffc27a" },
  { slug: "copywriter", role: "Copywriter", task: "Escribe copy que vende, en serie", tier: "near", x: 27, color: "#ff8a3d" },
  { slug: "analista", role: "Traffiker digital", task: "Lanza, mide y escala la pauta paga", tier: "near", x: 73, color: "#ff9e3d" },
  { slug: "guionista", role: "Atención al cliente", task: "Atiende, filtra y convierte leads", tier: "near", x: 91, color: "#ffb98a" },
  // fila lejana (fondo)
  { slug: "investigador", role: "Investigador", task: "Rastrea datos, fuentes y tendencias", tier: "far", x: 7, color: "#ffb066" },
  { slug: "auditor", role: "SEO", task: "Posiciona cada pieza en buscadores", tier: "far", x: 24, color: "#ffd199" },
  { slug: "editor", role: "Web master", task: "Despliega y mantiene la web al día", tier: "far", x: 41, color: "#ff7a18" },
  { slug: "guionista", role: "Editor de video", task: "Corta y monta piezas cinematográficas", tier: "far", x: 59, color: "#ff6a2a" },
  { slug: "copywriter", role: "Diseñador", task: "Crea el sistema visual de cada marca", tier: "far", x: 76, color: "#ffcf8f" },
  { slug: "analista", role: "Auditor", task: "Revisa calidad, marca y resultados", tier: "far", x: 93, color: "#ff5e1a" },
];

export default function OficinaLive() {
  const root = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const meter = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null); // -1 = Santiago
  const [isMobile, setIsMobile] = useState(false);
  const [live, setLive] = useState(false); // burbuja de Santiago al entrar en viewport

  // layout: escena 3D en tablet/desktop, grilla legible en móvil
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const upd = () => setIsMobile(mq.matches);
    upd();
    mq.addEventListener?.("change", upd);
    return () => mq.removeEventListener?.("change", upd);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    let ctx: gsap.Context | undefined;
    if (!reduced) {
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        // misma evolución 3D por scroll: el conjunto entra inclinado y se endereza
        if (scene.current) {
          gsap.fromTo(
            scene.current,
            { rotateX: 26, scale: 0.9, y: 40 },
            {
              rotateX: 0, scale: 1, y: 0, ease: "none",
              scrollTrigger: { trigger: el, start: "top 85%", end: "top 25%", scrub: true },
            }
          );
        }
        gsap.to(".ofi-ghost", {
          yPercent: -16, ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
        // parallax: el primer plano se mueve un poco distinto al fondo
        gsap.to(".ofi-me", {
          yPercent: 6, ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
      }, root);
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        setLive(true);
        if (meter.current) meter.current.style.transform = "scaleX(1)";
        const target = 1240;
        if (reduced) {
          if (counter.current) counter.current.textContent = target.toLocaleString("es-CO");
        } else {
          const start = performance.now();
          const dur = 1500;
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / dur);
            const v = Math.round(target * (t * (2 - t)));
            if (counter.current) counter.current.textContent = v.toLocaleString("es-CO");
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
        io.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      ctx?.revert();
    };
  }, [isMobile]);

  const active =
    hovered === null
      ? null
      : hovered === -1
        ? { role: "Santiago · Dirección", task: "Orquesta la oficina y da el visto bueno", color: "#ffc27a" }
        : AGENTS[hovered];

  return (
    <div
      ref={root}
      className="relative w-full overflow-hidden rounded-[26px] border border-white/5 bg-gradient-to-b from-[#0d0c0a] to-[#060504] px-5 pb-8 pt-6 md:px-8"
    >
      {/* fondo */}
      <span className="ofi-ghost pointer-events-none absolute inset-x-0 top-20 select-none text-center font-display text-[17vw] uppercase leading-none tracking-tight text-paper/[0.035]">
        OFICINA
      </span>
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(80% 55% at 50% 100%, rgba(255,122,24,0.16), transparent 62%)" }}
      />

      {/* header + medidor */}
      <div className="relative z-30 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-amber/80">
            Capacidad · Agentes de IA
          </span>
          <h3 className="mt-2 font-display text-3xl uppercase leading-[0.92] tracking-tight text-paper md:text-5xl">
            Una oficina <span className="text-amber">de agentes</span>
          </h3>
          <p className="mt-3 max-w-md font-sans text-sm text-paper/60">
            Tú al frente, dirigiendo; detrás, un equipo completo de agentes de IA —cada uno experto
            en su tarea— trabajando en paralelo para cualquier marca o proyecto.
          </p>
        </div>
        <div className="w-full max-w-[260px]">
          <div className="flex items-end justify-between">
            <span className="font-display text-3xl leading-none text-paper">
              <span ref={counter}>0</span>
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/45">piezas / mes</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              ref={meter}
              className="h-full w-full rounded-full"
              style={{ transformOrigin: "left", transform: "scaleX(0.05)", transition: "transform 1.5s ease-out", background: "linear-gradient(90deg,#ff7a18,#ffc27a)" }}
            />
          </div>
          <span className="mt-1.5 block font-mono text-[9px] uppercase tracking-[0.2em] text-paper/40">
            Carga operativa · 10 agentes activos
          </span>
        </div>
      </div>

      {/* escena 3D con profundidad (tablet / desktop) */}
      {!isMobile && (
      <div className="relative z-10 mt-6" style={{ perspective: "1200px" }}>
        <div
          ref={scene}
          className="relative h-[460px] w-full md:h-[520px]"
          style={{ transformStyle: "preserve-3d", transformOrigin: "50% 100%" }}
        >
          {/* piso en perspectiva */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 opacity-[0.10]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,158,61,0.6) 1px, transparent 1px), linear-gradient(to top, rgba(255,158,61,0.6) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
              transform: "perspective(480px) rotateX(64deg)",
              transformOrigin: "bottom",
            }}
          />

          {/* agentes (fondo + cercanos) */}
          {AGENTS.map((a, i) => {
            const far = a.tier === "far";
            const h = far ? 66 : 100;
            const bottom = far ? "46%" : "22%";
            const isHover = hovered === i;
            const dim = hovered !== null && hovered !== i && !isHover;
            return (
              <div
                key={i}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="absolute flex cursor-pointer flex-col items-center transition-[filter,opacity] duration-300"
                style={{
                  left: `${a.x}%`,
                  bottom,
                  transform: "translateX(-50%)",
                  zIndex: isHover ? 18 : far ? 2 : 6,
                  opacity: dim ? 0.4 : far ? 0.92 : 1,
                  filter: far && !isHover ? "blur(0.6px)" : "none",
                }}
              >
                <div
                  className="ofic-char relative"
                  style={{ height: h, width: h * 0.4, animationDelay: `${i * 0.17}s` }}
                >
                  <img
                    src={`/img/oficina/${a.slug}-front-left.png`}
                    alt={a.role}
                    className="ofic-a absolute inset-0 h-full w-full object-contain"
                    style={{ filter: isHover ? `drop-shadow(0 0 9px ${a.color})` : "drop-shadow(0 7px 6px rgba(0,0,0,0.5))" }}
                  />
                  <img
                    src={`/img/oficina/${a.slug}-front-right.png`}
                    alt=""
                    aria-hidden
                    className="ofic-b absolute inset-0 h-full w-full object-contain"
                    style={{ filter: isHover ? `drop-shadow(0 0 9px ${a.color})` : "drop-shadow(0 7px 6px rgba(0,0,0,0.5))" }}
                  />
                </div>
                <span className="-mt-1 h-1.5 rounded-[50%] bg-black/55 blur-[2px]" style={{ width: h * 0.32 }} />
                <span
                  className="mt-1 whitespace-nowrap rounded px-1.5 py-[2px] font-mono font-semibold uppercase leading-none tracking-wider text-ink"
                  style={{ backgroundColor: a.color, fontSize: far ? "8px" : "9px" }}
                >
                  {a.role}
                </span>
                <span className="mt-1 flex items-center gap-1 font-mono text-[7.5px] uppercase tracking-wider text-paper/45">
                  <span className="off-pulse h-1 w-1 rounded-full" style={{ background: a.color }} />
                  ejecutando
                </span>
              </div>
            );
          })}

          {/* Santiago en primer plano (busto / close-up) */}
          <div
            onMouseEnter={() => setHovered(-1)}
            onMouseLeave={() => setHovered(null)}
            className="ofi-me absolute bottom-0 left-1/2 z-10 flex -translate-x-1/2 cursor-pointer flex-col items-center"
            style={{ opacity: hovered !== null && hovered !== -1 ? 0.55 : 1, transition: "opacity 0.3s" }}
          >
            {live && (
              <div className="speech-bubble pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 w-max max-w-[230px] -translate-x-1/2">
                <div className="speech-bubble-inner relative rounded-2xl rounded-br-sm border border-amber/40 bg-paper px-4 py-2.5 shadow-[0_12px_34px_rgba(255,122,24,0.28)]">
                  <span className="block text-center font-sans text-[13px] font-semibold leading-snug text-ink">
                    ¿Qué vamos a automatizar hoy?
                  </span>
                  <span className="absolute -bottom-[6px] right-7 h-3 w-3 rotate-45 border-b border-r border-amber/40 bg-paper" />
                </div>
              </div>
            )}
            <div className="ofic-char relative h-[230px] w-[150px] overflow-hidden rounded-b-[40%]" style={{ maskImage: "linear-gradient(to bottom, #000 82%, transparent)" }}>
              <img
                src="/img/oficina/santiago-front-left.png"
                alt="Santiago"
                className="ofic-a absolute left-1/2 top-0 h-[380px] w-auto max-w-none -translate-x-1/2 object-contain"
                style={{ filter: "drop-shadow(0 10px 16px rgba(0,0,0,0.6))" }}
              />
              <img
                src="/img/oficina/santiago-front-right.png"
                alt=""
                aria-hidden
                className="ofic-b absolute left-1/2 top-0 h-[380px] w-auto max-w-none -translate-x-1/2 object-contain"
                style={{ filter: "drop-shadow(0 10px 16px rgba(0,0,0,0.6))" }}
              />
            </div>
            <span className="-mt-3 rounded-full bg-amber px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink shadow-[0_6px_20px_rgba(255,122,24,0.5)]">
              Santiago · Dirección
            </span>
          </div>
        </div>
      </div>
      )}

      {/* layout móvil: Santiago arriba + grilla legible de agentes */}
      {isMobile && (
        <div className="relative z-10 mt-6">
          <div className="relative mx-auto mb-6 flex w-[150px] flex-col items-center">
            {live && (
              <div className="speech-bubble pointer-events-none absolute bottom-full left-1/2 z-30 mb-1 w-max max-w-[200px] -translate-x-1/2">
                <div className="speech-bubble-inner relative rounded-2xl rounded-br-sm border border-amber/40 bg-paper px-3.5 py-2 shadow-[0_12px_34px_rgba(255,122,24,0.28)]">
                  <span className="block text-center font-sans text-[12px] font-semibold leading-snug text-ink">
                    ¿Qué vamos a automatizar hoy?
                  </span>
                  <span className="absolute -bottom-[6px] right-6 h-3 w-3 rotate-45 border-b border-r border-amber/40 bg-paper" />
                </div>
              </div>
            )}
            <div
              className="ofic-char relative h-[180px] w-[120px] overflow-hidden rounded-b-[40%]"
              style={{ maskImage: "linear-gradient(to bottom, #000 82%, transparent)" }}
            >
              <img
                src="/img/oficina/santiago-front-left.png"
                alt="Santiago"
                className="ofic-a absolute left-1/2 top-0 h-[300px] w-auto max-w-none -translate-x-1/2 object-contain"
                style={{ filter: "drop-shadow(0 10px 16px rgba(0,0,0,0.6))" }}
              />
              <img
                src="/img/oficina/santiago-front-right.png"
                alt=""
                aria-hidden
                className="ofic-b absolute left-1/2 top-0 h-[300px] w-auto max-w-none -translate-x-1/2 object-contain"
                style={{ filter: "drop-shadow(0 10px 16px rgba(0,0,0,0.6))" }}
              />
            </div>
            <span className="-mt-3 rounded-full bg-amber px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink shadow-[0_6px_20px_rgba(255,122,24,0.5)]">
              Santiago · Dirección
            </span>
          </div>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-6">
            {AGENTS.map((a, i) => (
              <li key={i} className="flex flex-col items-center text-center">
                <div
                  className="ofic-char relative h-[90px] w-9"
                  style={{ animationDelay: `${i * 0.17}s` }}
                >
                  <img
                    src={`/img/oficina/${a.slug}-front-left.png`}
                    alt={a.role}
                    className="ofic-a absolute inset-0 h-full w-full object-contain"
                    style={{ filter: "drop-shadow(0 7px 6px rgba(0,0,0,0.5))" }}
                  />
                  <img
                    src={`/img/oficina/${a.slug}-front-right.png`}
                    alt=""
                    aria-hidden
                    className="ofic-b absolute inset-0 h-full w-full object-contain"
                    style={{ filter: "drop-shadow(0 7px 6px rgba(0,0,0,0.5))" }}
                  />
                </div>
                <span
                  className="mt-1.5 whitespace-nowrap rounded px-1.5 py-[2px] font-mono text-[9px] font-semibold uppercase leading-none tracking-wider text-ink"
                  style={{ backgroundColor: a.color }}
                >
                  {a.role}
                </span>
                <span className="mt-1.5 text-[11px] leading-snug text-paper/55">{a.task}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* caption fija (reemplaza el tooltip que se solapaba) — solo desktop */}
      {!isMobile && (
        <div className="relative z-30 mt-3 flex min-h-[2.4rem] items-center justify-center border-t border-white/10 pt-3 text-center">
          {active ? (
            <span className="font-sans text-sm text-paper/80">
              <span className="font-semibold" style={{ color: active.color }}>
                {active.role}
              </span>
              <span className="text-paper/45"> — {active.task}</span>
            </span>
          ) : (
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/35">
              Pasa el cursor sobre el equipo para ver su rol
            </span>
          )}
        </div>
      )}

      {/* bullets de valor */}
      <ul className="relative z-30 mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-white/10 pt-5">
        {[
          "Un agente especializado por tarea",
          "Orquestados y trabajando en paralelo",
          "Producción continua 24/7, sin fatiga",
          "Se adapta a cualquier marca o flujo",
        ].map((b) => (
          <li key={b} className="flex items-center gap-1.5 font-sans text-[12px] text-paper/60">
            <span className="text-amber">+</span>
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}
