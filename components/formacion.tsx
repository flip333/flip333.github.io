"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const FORMACION = [
  { t: "Maestría · Generación y Gestión de Contenidos Digitales", e: "U. Jorge Tadeo Lozano" },
  { t: "Profesional en Cine y Televisión", e: "U. Jorge Tadeo Lozano" },
  { t: "Diplomatura MEDIA TALKS", e: "U. Javeriana" },
];

const CERTS = [
  "Agentes IA · Gamecode",
  "Desarrollo Web · IBM",
  "Transmedia · MinTIC",
  "Python · Domestika",
  "Imágenes con IA · Microsoft",
  "Azure OpenAI · Microsoft",
];

export default function Formacion() {
  const root = useRef<HTMLElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const reduced = useRef(false);
  const [shown, setShown] = useState(false);

  // inclinación 3D siguiendo el cursor sobre la foto
  const onTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced.current || !tilt.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    tilt.current.style.transform = `rotateY(${px * 16}deg) rotateX(${-py * 16}deg) scale(1.04)`;
  };
  const resetTilt = () => {
    if (tilt.current) tilt.current.style.transform = "rotateY(0deg) rotateX(0deg) scale(1)";
  };

  useEffect(() => {
    const g = body.current;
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
    const isReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    reduced.current = !!isReduced;
    if (isReduced || !root.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".form-kicker", {
        opacity: 0, y: 24, ease: "none",
        scrollTrigger: { trigger: ".form-head", start: "top 88%", end: "top 60%", scrub: true },
      });
      // Texto 3D evolutivo — receta del referente (leonardo): entrar + girar +
      // escalar + disolver. El titular llega volando desde el punto de fuga, muy
      // al fondo, girado y borroso, y se arma con el scroll hasta quedar nítido,
      // recto y al frente.
      gsap.fromTo(
        ".form-3d",
        { z: -1050, rotateX: 52, rotateZ: -13, scale: 0.4, opacity: 0, filter: "blur(18px)", transformOrigin: "50% 60%" },
        {
          z: 0, rotateX: 0, rotateZ: 0, scale: 1, opacity: 1, filter: "blur(0px)", ease: "none",
          scrollTrigger: { trigger: ".form-head", start: "top 99%", end: "top 34%", scrub: 0.6 },
        }
      );
      // la bajada tenue del subtítulo acompaña la llegada del titular
      gsap.from(".form-lead", {
        opacity: 0, y: 30, ease: "none",
        scrollTrigger: { trigger: ".form-head", start: "top 70%", end: "top 45%", scrub: true },
      });
      // la foto evoluciona con el scroll: llega desde el fondo, girada y
      // borrosa, y se resuelve nítida y de frente (misma receta del titular).
      gsap.fromTo(
        ".form-photo-scroll",
        { z: -420, rotateY: -22, rotateX: 11, scale: 0.78, opacity: 0, filter: "blur(13px)", transformOrigin: "50% 60%" },
        {
          z: 0, rotateY: 0, rotateX: 0, scale: 1, opacity: 1, filter: "blur(0px)", ease: "none",
          scrollTrigger: { trigger: ".form-photo", start: "top 94%", end: "top 46%", scrub: 0.6 },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="formacion" ref={root} className="relative z-10 overflow-hidden px-5 py-28 md:px-8">
      <div className="relative z-10 mx-auto max-w-[1240px]">
        {/* encabezado */}
        <div className="form-head" style={{ perspective: "760px", perspectiveOrigin: "50% 45%" }}>
          <div className="form-kicker mb-4 flex items-center gap-4">
            <span className="h-px w-12 bg-amber" />
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-paper/60">
              Formación
            </span>
          </div>
          <h2
            className="form-3d max-w-4xl font-display text-5xl uppercase leading-[0.9] tracking-tight text-paper will-change-transform md:text-[6.5rem]"
            style={{
              transformStyle: "preserve-3d",
              textShadow:
                "0 1px 0 #c2590f, 0 2px 0 #b1520e, 0 3px 0 #a04a0c, 0 5px 10px rgba(0,0,0,0.55)",
            }}
          >
            Formación <span className="text-amber">continua</span>
          </h2>
          <p className="form-lead mt-6 max-w-2xl font-sans text-base text-paper/65">
            Base académica formal y actualización permanente: posgrado, pregrado y certificaciones en
            IA, desarrollo y narrativa digital. Aprender es parte del método.
          </p>
        </div>

        {/* foto + formación + certificaciones */}
        <div className="mt-16 grid items-center gap-12 md:grid-cols-[0.82fr_1.18fr] md:gap-16">
          {/* retrato con evolución de scroll e inclinación al cursor */}
          <div
            className="form-photo relative mx-auto w-full max-w-[22rem] md:max-w-none"
            style={{ perspective: "1100px" }}
            onMouseMove={onTilt}
            onMouseLeave={resetTilt}
          >
            <div className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-amber/25 blur-3xl" />
            <div
              className="form-photo-scroll will-change-transform"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div
                ref={tilt}
                className="form-photo-tilt transition-transform duration-300 ease-out"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/img/santiago-formacion.png"
                  alt="Retrato de Santiago Muñoz"
                  width={2230}
                  height={2332}
                  draggable={false}
                  className="h-auto w-full select-none drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)]"
                />
              </div>
            </div>
            <span className="pointer-events-none absolute bottom-2 left-1 font-mono text-[10px] uppercase tracking-[0.22em] text-paper/55">
              [ Realizador &amp; IA ]
            </span>
          </div>

          {/* formación + certificaciones */}
          <div
            ref={body}
            className={`grid gap-10 transition-all duration-700 ${
              shown ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
          {/* formación académica */}
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-paper/45">
              Formación académica
            </span>
            <ul className="mt-5 space-y-5">
              {FORMACION.map((f, i) => (
                <li
                  key={f.t}
                  style={{ transitionDelay: `${i * 90}ms` }}
                  className={`group flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-500 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.05] ${
                    shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                  }`}
                >
                  <span className="mt-1 font-display text-xl leading-none text-amber/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block font-display text-lg uppercase leading-[1.05] tracking-tight text-paper">
                      {f.t}
                    </span>
                    <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-paper/45">
                      {f.e}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* certificaciones */}
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-paper/45">
              Certificaciones
            </span>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {CERTS.map((c, i) => (
                <span
                  key={c}
                  style={{ transitionDelay: `${i * 70}ms` }}
                  className={`glass rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/75 transition-all duration-500 hover:text-amber ${
                    shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                  }`}
                >
                  {c}
                </span>
              ))}
            </div>
            <p className="mt-6 max-w-sm font-sans text-sm leading-relaxed text-paper/50">
              Una ruta de aprendizaje que se mantiene al día con el ecosistema digital, de la narrativa
              a la inteligencia artificial aplicada.
            </p>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
