"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Accent = "amber" | "signal" | "paper";

type Skill = {
  tag: string;
  title: string;
  desc: string;
  stack: string[];
  meta: string;
  accent: Accent;
};

const SKILLS: Skill[] = [
  {
    tag: "01",
    title: "Desarrollo web a medida",
    desc: "Sitios y productos a medida, del diseño al código: rápidos, animados y listos para producción.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind", "Supabase"],
    meta: "Genflow · ASPU · Culturas Vivas",
    accent: "amber",
  },
  {
    tag: "02",
    title: "Marketing full-stack",
    desc: "El perfil completo: estrategia, pauta, SEO y contenido funcionando como un solo sistema.",
    stack: ["Meta Ads", "Google Ads", "SEO", "Analytics", "CRO"],
    meta: "Campañas en Colombia y LATAM",
    accent: "signal",
  },
  {
    tag: "03",
    title: "Automatización e IA a medida",
    desc: "No solo n8n: agentes y flujos a medida que ejecutan el trabajo repetitivo por sí solos.",
    stack: ["n8n", "Agentes IA", "APIs", "Webhooks"],
    meta: "Oficina de agentes 24/7",
    accent: "amber",
  },
  {
    tag: "04",
    title: "Producción audiovisual",
    desc: "Realizador audiovisual: dirección, cámara, guion y edición en proyectos reales — y video con IA cuando suma al relato.",
    stack: ["Dirección", "Realización", "Edición", "IA generativa", "Color"],
    meta: "BeBaby · Pallay · Rafa Trujillo",
    accent: "paper",
  },
  {
    tag: "05",
    title: "Diseño y dirección creativa",
    desc: "Identidad y sistema visual coherente en cada pieza, impresa o digital.",
    stack: ["Identidad", "UI", "Branding", "Editorial"],
    meta: "Del logo al sistema completo",
    accent: "signal",
  },
  {
    tag: "06",
    title: "Datos y consultoría 1:1",
    desc: "Dashboards, medición y una hoja de ruta clara de dónde la IA sí ahorra y dónde no.",
    stack: ["Dashboards", "KPIs", "Roadmap IA"],
    meta: "Diagnóstico accionable",
    accent: "amber",
  },
];

const STATS = [
  { n: "+6", l: "años en marketing y creatividad" },
  { n: "+40", l: "proyectos ejecutados" },
];

// Número con contador breve al entrar en viewport (conserva prefijos como "+").
function Stat({ n, l }: { n: string; l: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefix = n.replace(/[0-9].*$/, "");
    const target = parseInt(n.replace(/[^0-9]/g, ""), 10) || 0;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (reduced) {
      el.textContent = prefix + target.toLocaleString("es-CO");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        const start = performance.now();
        const dur = 1100;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / dur);
          const v = Math.round(target * (t * (2 - t))); // easeOut
          el.textContent = prefix + v.toLocaleString("es-CO");
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.disconnect();
      },
      { rootMargin: "0px 0px -15% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [n]);

  return (
    <div className="terr-stat flex flex-col items-center text-center">
      <div className="font-display text-4xl leading-none text-paper md:text-5xl">
        <span ref={ref}>{n.replace(/[0-9].*$/, "") + "0"}</span>
      </div>
      <div className="mt-1.5 max-w-[160px] font-mono text-[10px] uppercase tracking-[0.18em] text-paper/45">
        {l}
      </div>
    </div>
  );
}

const dotClass = (a: Accent) => (a === "amber" ? "bg-amber" : a === "signal" ? "bg-signal" : "bg-paper");
const accentHex = (a: Accent) => (a === "amber" ? "#ff7a18" : a === "signal" ? "#ff9e3d" : "#f3ede3");

function SkillCard({ s, shown, i }: { s: Skill; shown: boolean; i: number }) {
  const ref = useRef<HTMLElement>(null);
  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  const hex = accentHex(s.accent);
  return (
    <article
      ref={ref}
      onMouseMove={onMove}
      style={{ transitionDelay: `${i * 90}ms` }}
      className={`skill-card group relative flex flex-col overflow-hidden rounded-[22px] border border-white/10 bg-white/[0.03] p-7 transition-all duration-500 will-change-transform hover:-translate-y-2 hover:border-white/20 hover:bg-white/[0.05] ${
        shown ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
    >
      {/* resplandor que sigue el cursor */}
      <span
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: "radial-gradient(260px circle at var(--mx,50%) var(--my,0%), rgba(255,122,24,0.16), transparent 60%)" }}
      />
      {/* barra de acento que crece en hover */}
      <span
        className="absolute left-0 top-0 h-[3px] w-full origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100"
        style={{ background: hex }}
      />
      <div className="relative flex flex-1 flex-col">
        <div className="mb-6 flex items-center justify-between">
          <span className="font-display text-sm text-paper/40">{s.tag}</span>
          <span className={`h-2.5 w-2.5 rounded-full ${dotClass(s.accent)}`} />
        </div>
        <h3 className="font-display text-2xl uppercase leading-none tracking-tight text-paper">{s.title}</h3>
        <p className="mt-3 font-sans text-sm text-paper/60">{s.desc}</p>

        {/* stack / contexto visual */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {s.stack.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-wider text-paper/70 transition-colors duration-300 group-hover:border-white/20 group-hover:text-paper"
            >
              {t}
            </span>
          ))}
        </div>

        {/* experiencia / dónde se aplicó */}
        <div className="mt-auto pt-6">
          <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/45">
            <span className="h-px w-5" style={{ background: hex }} />
            {s.meta}
          </span>
        </div>
      </div>
    </article>
  );
}

export default function Territorios() {
  const root = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const g = grid.current;
    if (!g) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" }
    );
    io.observe(g);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !root.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".terr-kicker", {
        opacity: 0, y: 24, ease: "none",
        scrollTrigger: { trigger: ".terr-head", start: "top 88%", end: "top 60%", scrub: true },
      });
      // texto 3D evolutivo: entra inclinado en el eje X y se endereza con el scroll
      gsap.fromTo(
        ".terr-3d",
        { rotateX: 42, z: -240, opacity: 0.15, transformOrigin: "50% 100%" },
        {
          rotateX: 0, z: 0, opacity: 1, ease: "none",
          scrollTrigger: { trigger: ".terr-head", start: "top 92%", end: "top 38%", scrub: true },
        }
      );
      gsap.from(".terr-stat", {
        opacity: 0, y: 20, duration: 0.6, stagger: 0.1, ease: "power2.out",
        scrollTrigger: { trigger: ".terr-stats", start: "top 85%", toggleActions: "play none none none" },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="territorios" ref={root} className="relative z-10 overflow-hidden px-5 py-28 md:px-8">
      <div className="relative z-10 mx-auto max-w-[1240px]">
        <div className="terr-head" style={{ perspective: "900px" }}>
          <div className="terr-kicker mb-4 flex items-center gap-4">
            <span className="h-px w-12 bg-amber" />
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-paper/60">
              Skills · Experiencia
            </span>
          </div>
          <h2
            className="terr-3d max-w-4xl font-display text-5xl uppercase leading-[0.9] tracking-tight text-paper md:text-[6.5rem]"
            style={{
              transformStyle: "preserve-3d",
              textShadow:
                "0 1px 0 #c2590f, 0 2px 0 #b1520e, 0 3px 0 #a04a0c, 0 5px 10px rgba(0,0,0,0.55)",
            }}
          >
            Skills <span className="text-amber">&amp;</span> experiencia
          </h2>
          <p className="mt-6 max-w-xl font-sans text-base text-paper/60">
            Un mismo perfil que diseña, programa, automatiza y produce. Las piezas no van por
            separado: trabajan juntas en cada proyecto.
          </p>
        </div>

        {/* experiencia en números — paralelos y simétricos a lo ancho */}
        <div className="terr-stats mt-12 grid grid-cols-2 divide-x divide-white/10 border-y border-white/10 py-7">
          {STATS.map((st) => (
            <Stat key={st.l} n={st.n} l={st.l} />
          ))}
        </div>

        <div ref={grid} className="terr-grid mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((s, i) => (
            <SkillCard key={s.tag} s={s} shown={shown} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
