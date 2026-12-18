"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const LINKS = [
  { n: "01", label: "Inicio", href: "#" },
  { n: "02", label: "Qué hago", href: "#territorios" },
  { n: "03", label: "Casos", href: "#casos" },
  { n: "04", label: "Implementación IA", href: "#ia" },
  { n: "05", label: "Sistemas de contenido", href: "#sistemas-contenido" },
  { n: "06", label: "Formación", href: "#formacion" },
  { n: "07", label: "Marcas", href: "#marcas" },
  { n: "08", label: "Contacto", href: "#contacto" },
];

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Behance", href: "https://www.behance.net/" },
  { label: "Email", href: "mailto:santiago.digital333@gmail.com" },
];

function Clock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const tick = () =>
      setT(
        new Date().toLocaleTimeString("es-CO", {
          timeZone: "America/Bogota",
          hour12: false,
        })
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{t}</span>;
}

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="fixed inset-x-0 top-0 z-[60]"
      >
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between px-5 md:px-8">
          <a
            href="#"
            className="font-display text-lg uppercase leading-none tracking-wide text-paper mix-blend-difference"
          >
            Santiago Muñoz<span className="text-amber">.</span>
          </a>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-paper/50 md:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-amber" />
              Disponible
            </span>
            <a
              href="#contacto"
              className="hidden rounded-full bg-paper px-5 py-2 font-sans text-sm font-medium text-ink transition-transform hover:scale-[1.03] md:block"
            >
              Hablemos
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              className="flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-paper backdrop-blur-sm transition-colors hover:border-amber/50"
            >
              {open ? "Cerrar" : "Menú"}
              <span className="relative flex h-3 w-3 flex-col justify-center gap-[3px]">
                <span
                  className={`h-[1.5px] w-full bg-paper transition-transform duration-300 ${open ? "translate-y-[4.5px] rotate-45" : ""}`}
                />
                <span
                  className={`h-[1.5px] w-full bg-paper transition-opacity duration-300 ${open ? "opacity-0" : ""}`}
                />
                <span
                  className={`h-[1.5px] w-full bg-paper transition-transform duration-300 ${open ? "-translate-y-[4.5px] -rotate-45" : ""}`}
                />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-ink"
          >
            {/* glow de fondo */}
            <div
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{
                background:
                  "radial-gradient(90% 60% at 80% 10%, rgba(255,122,24,0.16), transparent 60%)",
              }}
            />

            <div className="relative z-10 mx-auto flex h-full w-full max-w-[1240px] flex-col px-5 pb-10 pt-24 md:px-8">
              <nav className="flex flex-1 flex-col justify-center gap-1 md:gap-2">
                {LINKS.map((l, i) => (
                  <div key={l.href} className="overflow-hidden">
                    <motion.a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "110%" }}
                      transition={{
                        duration: 0.6,
                        delay: 0.12 + i * 0.05,
                        ease: [0.33, 1, 0.68, 1],
                      }}
                      className="group flex items-baseline gap-4 py-1"
                    >
                      <span className="font-mono text-xs text-amber/70 md:text-sm">
                        [{l.n}]
                      </span>
                      <span className="font-display text-4xl uppercase leading-[0.95] tracking-tight text-paper/80 transition-all duration-300 group-hover:translate-x-3 group-hover:text-paper md:text-7xl">
                        {l.label}
                      </span>
                    </motion.a>
                  </div>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="flex flex-col gap-4 border-t border-white/10 pt-6 md:flex-row md:items-end md:justify-between"
              >
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/40">
                    Bogotá, Colombia · <Clock />
                  </span>
                  <a
                    href="mailto:santiago.digital333@gmail.com"
                    className="font-display text-xl uppercase tracking-tight text-paper transition-colors hover:text-amber md:text-2xl"
                  >
                    santiago.digital333@gmail.com
                  </a>
                </div>
                <div className="flex gap-5">
                  {SOCIALS.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/60 transition-colors hover:text-amber"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
