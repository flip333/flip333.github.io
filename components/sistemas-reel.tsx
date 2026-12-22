"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// 14 clips reales únicos (versiones "tile" ligeras ~480px) — ninguno repetido.
const TILES = [
  { src: "/video/tile/sis-bebaby.mp4", label: "Ad · RRSS" },
  { src: "/video/tile/sis-pallay.mp4", label: "UGC" },
  { src: "/video/tile/sis-gen3.mp4", label: "Video IA" },
  { src: "/video/tile/sis-hf1206.mp4", label: "Video IA" },
  { src: "/video/tile/sis-porsh.mp4", label: "Producto" },
  { src: "/video/tile/sis-claymation.mp4", label: "Stop-motion" },
  { src: "/video/tile/sis-gen5.mp4", label: "Stop-motion" },
  { src: "/video/tile/sis-emsj.mp4", label: "Campaña" },
  { src: "/video/tile/sis-gen1.mp4", label: "Video IA" },
  { src: "/video/tile/sis-hf1122.mp4", label: "Video IA" },
  { src: "/video/tile/sis-portfolio.mp4", label: "Reel" },
  { src: "/video/tile/sis-gen2.mp4", label: "Video IA" },
  { src: "/video/tile/sis-reel.mp4", label: "Reel" },
  { src: "/video/tile/sis-gen4.mp4", label: "Stop-motion" },
];
const N = TILES.length; // 14

type Rect = { x: number; y: number; w: number; h: number };

export default function SistemasReel() {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLDivElement>(null);
  const tiles = useRef<HTMLDivElement[]>([]);
  const inners = useRef<HTMLDivElement[]>([]);
  const vids = useRef<HTMLVideoElement[]>([]);
  const rects = useRef<{ start: Rect[]; end: Rect[] }>({ start: [], end: [] });
  const raw = useRef(0);
  const smooth = useRef(0);
  const visibleCount = useRef(N);

  useEffect(() => {
    const st = stage.current;
    const tr = track.current;
    if (!st || !tr) return;
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    const computeRects = () => {
      const W = st.clientWidth;
      const H = st.clientHeight;
      const mobile = W < 740;
      // En móvil: 4 columnas con un subconjunto de clips (proporción tipo reel
      // vertical) en vez de 7 tiras delgadas. Desktop se mantiene en 7×2 = 14.
      const cols = mobile ? 4 : 7;
      const count = mobile ? 8 : N;
      visibleCount.current = count;
      const rows = Math.ceil(count / cols); // 2 en ambos casos

      const start: Rect[] = [];
      const end: Rect[] = [];

      // INICIO: matriz compacta centrada
      const gapS = Math.max(8, W * (mobile ? 0.012 : 0.007));
      const tileS = mobile
        ? Math.min(150, (W * 0.94 - (cols - 1) * gapS) / cols)
        : Math.min(128, W / 8.2);
      const mW = cols * tileS + (cols - 1) * gapS;
      const mH = rows * tileS + (rows - 1) * gapS;
      const ox = (W - mW) / 2;
      const oy = (H - mH) / 2;

      // FINAL: dos filas verticales grandes, juntas al centro (banda de texto en medio)
      const padX = Math.max(12, W * (mobile ? 0.03 : 0.02));
      const gapE = Math.max(8, W * (mobile ? 0.012 : 0.01));
      const colW = (W - 2 * padX - (cols - 1) * gapE) / cols;
      const hTop = [1.5, 1.28, 1.62, 1.4, 1.55, 1.3, 1.48];
      const hBot = [1.34, 1.58, 1.3, 1.52, 1.36, 1.6, 1.42];
      const band = H * 0.2; // banda central para el texto (más aire)
      const cy = H / 2;

      for (let i = 0; i < N; i++) {
        const el = tiles.current[i];
        if (i >= count) {
          if (el) el.style.display = "none";
          continue;
        }
        if (el) el.style.display = "";
        const r = Math.floor(i / cols);
        const c = i % cols;
        start[i] = { x: ox + c * (tileS + gapS), y: oy + r * (tileS + gapS), w: tileS, h: tileS };

        let h = colW * (r === 0 ? hTop[c] : hBot[c]);
        h = Math.min(h, H * (mobile ? 0.3 : 0.46));
        const x = padX + c * (colW + gapE);
        const jitter = (c % 2) * H * 0.02;
        const y = r === 0 ? cy - band / 2 - h - jitter : cy + band / 2 + jitter;
        end[i] = { x, y, w: colW, h };
      }
      rects.current = { start, end };

      end.forEach((e, i) => {
        const el = tiles.current[i];
        if (!el || !e) return;
        el.style.left = e.x + "px";
        el.style.top = e.y + "px";
        el.style.width = e.w + "px";
        el.style.height = e.h + "px";
      });
    };

    const smoothstep = (x: number) => x * x * (3 - 2 * x);
    const STAGGER = 0.04;
    const WINDOW = 1.0;
    const TOTAL = WINDOW + (N - 1) * STAGGER;

    const paint = (p: number) => {
      const { start, end } = rects.current;
      for (let i = 0; i < N; i++) {
        const s = start[i];
        const e = end[i];
        if (!s || !e) continue;
        const ls = ((N - 1 - i) * STAGGER) / TOTAL;
        const le = ((N - 1 - i) * STAGGER + WINDOW) / TOTAL;
        let t = (p - ls) / (le - ls);
        t = t < 0 ? 0 : t > 1 ? 1 : t;
        t = smoothstep(t);
        const curW = s.w + (e.w - s.w) * t;
        const curH = s.h + (e.h - s.h) * t;
        const sx = curW / e.w;
        const sy = curH / e.h;
        const curCx = s.x + (e.x - s.x) * t + curW / 2;
        const curCy = s.y + (e.y - s.y) * t + curH / 2;
        const tx = curCx - (e.x + e.w / 2);
        const ty = curCy - (e.y + e.h / 2);
        const el = tiles.current[i];
        if (el) el.style.transform = `translate(${tx}px,${ty}px) scale(${sx},${sy})`;
        const m = Math.max(sx, sy);
        const inner = inners.current[i];
        if (inner) inner.style.transform = `scale(${m / sx},${m / sy})`;
      }
      const ov = overlay.current;
      if (ov) {
        const o = Math.max(0, Math.min(1, (p - 0.5) / 0.38));
        ov.style.opacity = String(o);
        ov.style.transform = `translateY(${(1 - o) * 22}px)`;
      }
      // indicador "Desliza": visible al principio, se va al avanzar el scroll
      const hn = hint.current;
      if (hn) hn.style.opacity = String(Math.max(0, 1 - p / 0.1));
    };

    computeRects();
    smooth.current = reduced ? 1 : 0;
    paint(smooth.current);

    const ro = new ResizeObserver(() => {
      computeRects();
      paint(smooth.current);
    });
    ro.observe(st);

    const stt = ScrollTrigger.create({
      trigger: tr,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        raw.current = self.progress;
      },
    });

    let last = performance.now();
    let rafId = 0;
    let running = true;
    let settled = false;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reduced) {
        const k = 1 - Math.exp(-dt / 0.076);
        smooth.current += (raw.current - smooth.current) * k;
        paint(smooth.current);
      }
      const isSettled = smooth.current > 0.9 || reduced;
      if (isSettled !== settled) {
        settled = isSettled;
        st.dataset.settled = settled ? "1" : "0";
      }
      if (running) rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries[0]?.isIntersecting;
        running = !!vis;
        if (vis) {
          last = performance.now();
          rafId = requestAnimationFrame(loop);
        }
        vids.current.forEach((v, i) => {
          if (!v) return;
          if (vis && i < visibleCount.current) v.play().catch(() => {});
          else v.pause();
        });
      },
      { rootMargin: "250px" }
    );
    io.observe(tr);

    return () => {
      cancelAnimationFrame(rafId);
      running = false;
      stt.kill();
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div ref={track} className="relative" style={{ height: "240svh" }}>
      <div ref={stage} data-settled="0" className="group/stage sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* indicador de interacción: deja claro que la producción se recorre deslizando */}
        <div ref={hint} className="pointer-events-none absolute inset-x-0 bottom-6 z-40 flex justify-center px-5">
          <div className="flex items-center gap-2.5 rounded-full border border-paper/15 bg-ink/55 px-4 py-2.5 backdrop-blur-sm sm:gap-3 sm:px-5">
            <span className="whitespace-nowrap font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-paper/90 sm:tracking-[0.3em] sm:text-[11px]">
              Desliza para explorar
            </span>
            <span className="animate-bounce text-base leading-none text-amber">↓</span>
          </div>
        </div>

        {/* texto central que aparece con el scroll */}
        <div
          ref={overlay}
          className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center text-center opacity-0"
        >
          {/* respaldo para legibilidad sobre los videos */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[46%] w-[120%] -translate-x-1/2 -translate-y-1/2"
            style={{ background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(8,7,6,0.92) 0%, rgba(8,7,6,0.75) 45%, transparent 75%)" }}
          />
          <span className="relative font-mono text-[10px] uppercase tracking-[0.4em] text-amber">
            Sistemas integrales
          </span>
          <h3
            className="relative mt-2 font-display text-[15vw] uppercase leading-[0.82] tracking-tight text-paper md:text-[8vw]"
            style={{ textShadow: "0 2px 30px rgba(0,0,0,0.8), 0 0 60px rgba(255,122,24,0.25)" }}
          >
            A <span className="text-amber">medida</span>
          </h3>
          <p className="relative mt-3 max-w-[18rem] font-sans text-sm text-paper/80 md:max-w-lg md:text-base">
            Contenido que complementa el ecosistema digital de cada proyecto — con estrategia,
            storytelling y realización, no solo IA.
          </p>
        </div>

        {TILES.map((tile, i) => (
          <div
            key={i}
            ref={(el) => {
              if (el) tiles.current[i] = el;
            }}
            className="absolute overflow-hidden rounded-lg border border-white/5 bg-[#0a0908] shadow-[0_10px_40px_rgba(0,0,0,0.4)] will-change-transform md:rounded-2xl"
            style={{ transformOrigin: "center center" }}
          >
            <div
              ref={(el) => {
                if (el) inners.current[i] = el;
              }}
              className="absolute inset-0 will-change-transform"
              style={{ transformOrigin: "center center" }}
            >
              <video
                ref={(el) => {
                  if (el) vids.current[i] = el;
                }}
                src={tile.src}
                muted
                loop
                playsInline
                preload="none"
                className="h-full w-full object-cover"
              />
            </div>
            <span className="pointer-events-none absolute bottom-1.5 left-1.5 rounded bg-ink/70 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-wider text-paper/80 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-data-[settled=1]/stage:opacity-100 md:bottom-2 md:left-2 md:text-[9px]">
              {tile.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
