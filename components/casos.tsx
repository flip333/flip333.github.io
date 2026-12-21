"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

type Project = {
  title: string;
  tag: string;
  cover: string;
  href: string;
  desc: string;
};

// Proyectos web reales. Orden: Genflow → Culturas Vivas → ASPU → Rafa.
const PROJECTS: Project[] = [
  {
    title: "Genflow",
    tag: "SaaS · IA",
    cover: "/img/casos/genflow-site.jpg",
    href: "https://genflow.digital",
    desc: "Producto y landing para generar contenido con IA, de la marca al código.",
  },
  {
    title: "Culturas Vivas",
    tag: "Congreso · Web",
    cover: "/img/casos/cultura-viva.jpg",
    href: "https://iaccm-2026-cultura-viva.vercel.app/",
    desc: "Web del primer encuentro trianual de culturas vivas en Isla Mauricio: editorial, inmersiva y multilingüe.",
  },
  {
    title: "ASPU",
    tag: "Institucional",
    cover: "/img/casos/aspu-site.jpg",
    href: "https://aspucol.org/",
    desc: "El sindicato de profesores universitarios de Colombia, ahora en línea y en uso.",
  },
  {
    title: "Rafa Trujillo",
    tag: "Música · Artista",
    cover: "/img/casos/rafa-site.jpg",
    href: "https://rafatrujillo.xyz/",
    desc: "Dirección creativa y desarrollo de punta a punta para la web de un artista.",
  },
];

// ---- Geometría curva (reel cilíndrico) ----
const PLANE_W = 2.38;
const PLANE_H = 1.5771;
const BEND = 0.32;

function bentPlane(): THREE.PlaneGeometry {
  const g = new THREE.PlaneGeometry(PLANE_W, PLANE_H, 48, 24);
  const pos = g.attributes.position as THREE.BufferAttribute;
  const halfW = PLANE_W / 2;
  const radius = halfW / BEND;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const angle = (x / halfW) * BEND;
    const nx = Math.sin(angle) * radius;
    const nz = (Math.cos(angle) - 1) * radius;
    pos.setXYZ(i, nx, y, pos.getZ(i) + nz);
  }
  pos.needsUpdate = true;
  g.computeVertexNormals();
  return g;
}

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uMap;
  uniform float uAspect;    // w/h del plano
  uniform float uTexAspect; // w/h de la imagen real
  uniform float uRadius;    // radio esquina en unidades uv-y
  uniform float uOpacity;

  float roundedMask(vec2 uv) {
    // centra y lleva a extensión con aspecto para esquinas circulares
    vec2 p = (uv - 0.5);
    p.x *= uAspect;
    vec2 ext = vec2(0.5 * uAspect, 0.5);
    vec2 d = abs(p) - (ext - vec2(uRadius));
    float outside = length(max(d, 0.0)) - uRadius;
    float aa = fwidth(outside) + 0.0015;
    return 1.0 - smoothstep(0.0, aa, outside);
  }

  void main() {
    float m = roundedMask(vUv);
    if (m < 0.01) discard;
    // object-cover: recorta sin deformar según el aspecto real de la imagen
    float sX = min(1.0, uAspect / uTexAspect);
    float sY = min(1.0, uTexAspect / uAspect);
    vec2 uv = (vUv - 0.5) * vec2(sX, sY) + 0.5;
    vec3 col = texture2D(uMap, uv).rgb;
    // sombreado sutil por curvatura en los costados
    float side = abs(vUv.x - 0.5) * 2.0;
    col *= 1.0 - 0.20 * side * side;
    // viñeta inferior leve para integrar con el fondo oscuro
    col *= 0.9 + 0.1 * smoothstep(0.0, 0.6, vUv.y);
    gl_FragColor = vec4(col, m * uOpacity);
  }
`;

export default function Casos() {
  const section = useRef<HTMLElement>(null);
  const canvasEl = useRef<HTMLCanvasElement>(null);
  const [front, setFront] = useState(0);
  const [webgl, setWebgl] = useState(true);
  const frontRef = useRef(0);

  useEffect(() => {
    const host = canvasEl.current;
    const sec = section.current;
    if (!host || !sec) return;

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    // --- Three setup (React es dueño del <canvas>) ---
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: host, antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      setWebgl(false);
      return;
    }
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    host.style.touchAction = "pan-y";
    host.style.cursor = "grab";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(65.7, 1, 0.1, 40);
    camera.position.set(0, 0, 8.1);

    const N = PROJECTS.length;
    const geo = bentPlane();
    const loader = new THREE.TextureLoader();
    const meshes: THREE.Mesh[] = [];

    PROJECTS.forEach((p) => {
      const mat = new THREE.ShaderMaterial({
        uniforms: {
          uMap: { value: null },
          uAspect: { value: PLANE_W / PLANE_H },
          uTexAspect: { value: PLANE_W / PLANE_H },
          uRadius: { value: 0.07 },
          uOpacity: { value: 1 },
        },
        vertexShader: VERT,
        fragmentShader: FRAG,
        transparent: true,
        side: THREE.DoubleSide,
        // Las tarjetas están curvadas y se solapan en 3D: sin depth test/write
        // evitamos que una "atraviese" a otra; el orden lo da renderOrder
        // (algoritmo del pintor: frontal al final = encima).
        depthTest: false,
        depthWrite: false,
      });
      const tex = loader.load(p.cover, (t) => {
        const img = t.image as HTMLImageElement | undefined;
        if (img && img.width) mat.uniforms.uTexAspect.value = img.width / img.height;
      });
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      mat.uniforms.uMap.value = tex;
      const m = new THREE.Mesh(geo, mat);
      scene.add(m);
      meshes.push(m);
    });

    // --- layout por viewport ---
    let trackRadius = 2.8;
    let trackDepth = 2.6;
    let pitch = 0.52;
    let mobile = false;
    const THETA = 0.73;

    function layoutForViewport() {
      const w = host!.clientWidth;
      mobile = w < 740;
      // En móvil: frontal protagonista, vecinos más atrás (y luego atenuados)
      // para que no se amontonen ni se corten a los lados.
      trackRadius = mobile ? 2.05 : 2.95;
      trackDepth = mobile ? 2.95 : 2.7;
      pitch = mobile ? 0.42 : 0.52;
      camera.position.z = mobile ? 9.3 : 8.1;
    }

    function resize() {
      const w = host!.clientWidth;
      const h = host!.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      layoutForViewport();
      camera.updateProjectionMatrix();
    }
    resize();

    // --- estado del reel ---
    let phase = 0; // índice flotante amortiguado
    let target = 0; // índice destino (arrastre / teclado / tap)
    let velocity = 0;
    let last = performance.now();
    const SENS = 1 / 120; // px de arrastre horizontal por tarjeta

    const wrap = (r: number) => {
      // envuelve a [-N/2, N/2)
      let v = r;
      while (v < -N / 2) v += N;
      while (v >= N / 2) v -= N;
      return v;
    };

    function updateFront() {
      const idx = ((Math.round(phase) % N) + N) % N;
      if (idx !== frontRef.current) {
        frontRef.current = idx;
        setFront(idx);
      }
    }

    function render(now: number) {
      const dtRaw = (now - last) / 1000;
      const dt = Math.min(dtRaw, 0.05);
      last = now;

      const prev = phase;
      phase += (target - phase) * (1 - Math.exp(-13 * dt));
      velocity = (phase - prev) / Math.max(dt, 0.001);

      for (let i = 0; i < N; i++) {
        const relative = wrap(i - phase);
        const theta = relative * THETA;
        const m = meshes[i];
        m.position.x = Math.sin(theta) * trackRadius;
        m.position.y = relative * pitch;
        m.position.z = Math.cos(theta) * trackDepth - 0.28;
        m.rotation.y = Math.atan2(trackDepth * Math.sin(theta), trackRadius * Math.cos(theta));
        m.rotation.x = relative * -0.01 + THREE.MathUtils.clamp(velocity * 0.03, -0.12, 0.12);
        // profundidad para ordenar y atenuar lejanos
        m.renderOrder = Math.round(1000 - Math.abs(relative) * 100);
        const mat = m.material as THREE.ShaderMaterial;
        const fall = mobile ? 0.66 : 0.42; // vecinos más tenues en móvil
        mat.uniforms.uOpacity.value = THREE.MathUtils.clamp(1 - Math.abs(relative) * fall, 0.06, 1);
        m.visible = Math.abs(relative) <= N / 2;
      }

      updateFront();
      renderer.render(scene, camera);
    }

    // --- loop con pausa fuera de vista / pestaña oculta ---
    let rafId = 0;
    let visible = true;
    let running = false;
    function tick(now: number) {
      render(now);
      if (running) rafId = requestAnimationFrame(tick);
    }
    function start() {
      if (running || !visible || document.hidden) return;
      running = true;
      last = performance.now();
      rafId = requestAnimationFrame(tick);
    }
    function stop() {
      running = false;
      cancelAnimationFrame(rafId);
    }

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0.05 }
    );
    io.observe(sec);

    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    const ro = new ResizeObserver(() => resize());
    ro.observe(host);

    // Sin scroll-pin: la navegación es por arrastre/deslizamiento.
    if (reduced) render(performance.now());

    // --- arrastre / deslizamiento / tap (navegación principal) ---
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let moved = 0;
    let dragStartTarget = 0;
    let pid = -1;
    const el = renderer.domElement;

    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const pickIndex = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(meshes, false);
      return hits.length ? meshes.indexOf(hits[0].object as THREE.Mesh) : -1;
    };
    // lleva el destino al índice i por el camino más corto (reel continuo)
    const goTo = (i: number) => {
      let delta = i - (((Math.round(phase) % N) + N) % N);
      if (delta > N / 2) delta -= N;
      if (delta < -N / 2) delta += N;
      target = Math.round(phase) + delta;
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      moved = 0;
      startX = e.clientX;
      startY = e.clientY;
      dragStartTarget = target;
      pid = e.pointerId;
      el.setPointerCapture?.(pid);
      el.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      moved = Math.max(moved, Math.abs(dx), Math.abs(dy));
      // deslizar a la izquierda avanza; el destino sigue al dedo (persistente)
      target = dragStartTarget - dx * SENS;
    };
    const finish = (e: PointerEvent, canceled: boolean) => {
      if (!dragging) return;
      dragging = false;
      el.style.cursor = "grab";
      if (pid >= 0) {
        try {
          el.releasePointerCapture?.(pid);
        } catch {}
        pid = -1;
      }
      if (canceled) {
        // el navegador tomó el gesto (scroll vertical): solo asienta
        target = Math.round(target);
        return;
      }
      const curFront = ((Math.round(phase) % N) + N) % N;
      if (moved < 6) {
        // tap: tarjeta lateral → al frente; tarjeta frontal → abre el proyecto
        const hit = pickIndex(e);
        if (hit >= 0 && hit !== curFront) {
          goTo(hit);
        } else {
          const p = PROJECTS[curFront];
          if (p?.href) window.open(p.href, "_blank", "noopener,noreferrer");
        }
      } else {
        // inercia + imán a la tarjeta más cercana
        target = Math.round(target + THREE.MathUtils.clamp(velocity * 0.12, -1.2, 1.2));
      }
    };
    const onUp = (e: PointerEvent) => finish(e, false);
    const onCancel = (e: PointerEvent) => finish(e, true);
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onCancel);

    // --- teclado ---
    const onKey = (e: KeyboardEvent) => {
      if (!visible) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        target = Math.round(phase) + 1;
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        target = Math.round(phase) - 1;
      } else if (e.key === "Home") {
        target = 0;
      }
    };
    window.addEventListener("keydown", onKey);

    start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("keydown", onKey);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onCancel);
      geo.dispose();
      meshes.forEach((m) => {
        const mat = m.material as THREE.ShaderMaterial;
        (mat.uniforms.uMap.value as THREE.Texture)?.dispose();
        mat.dispose();
      });
      renderer.dispose();
      // El <canvas> lo gestiona React; no lo removemos manualmente.
    };
  }, []);

  const p = PROJECTS[front];

  return (
    <section id="casos" ref={section} className="relative h-screen overflow-hidden">

      {/* Titular detrás del reel */}
      <div className="pointer-events-none absolute inset-0 z-[5] flex flex-col items-center justify-center text-center">
        <h2 className="font-display text-[14vw] uppercase leading-[0.86] tracking-tight text-paper/[0.07] md:text-[10vw]">
          Buen trabajo.
          <br />
          Otras perspectivas.
        </h2>
      </div>

      {/* kicker */}
      <div className="absolute left-5 top-24 z-20 flex items-center gap-4 md:left-8">
        <span className="h-px w-12 bg-amber" />
        <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-paper/60">Casos · Web</span>
      </div>

      {/* Canvas del reel */}
      {webgl ? (
        <canvas ref={canvasEl} className="absolute inset-0 z-10 block h-full w-full" />
      ) : (
        // Fallback sin WebGL: grid estático accesible
        <div className="absolute inset-0 z-10 flex items-center justify-center p-6">
          <div className="grid w-full max-w-5xl grid-cols-1 gap-5 sm:grid-cols-3">
            {PROJECTS.map((pr) => (
              <a
                key={pr.title}
                href={pr.href || "#contacto"}
                target={pr.href ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group block overflow-hidden rounded-[18px]"
              >
                <img src={pr.cover} alt={pr.title} className="aspect-[16/10] w-full object-cover object-top" />
                <p className="mt-2 font-display text-xl uppercase tracking-tight text-paper">{pr.title}</p>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Caption en vivo del proyecto frontal (sin contenedor por tarjeta) */}
      <div className="absolute inset-x-0 bottom-10 z-20 flex justify-center px-5">
        <div className="max-w-xl text-center">
          <span
            className="font-mono text-[10px] uppercase tracking-[0.28em]"
            style={{ color: "#ff9e3d" }}
          >
            {p.tag}
          </span>
          <h3 className="mt-2 font-display text-4xl uppercase leading-none tracking-tight text-paper md:text-5xl">
            {p.title}
          </h3>
          <p className="mx-auto mt-3 max-w-md font-sans text-sm text-paper/65">{p.desc}</p>
          {p.href ? (
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-amber transition-opacity hover:opacity-70"
            >
              Ver en vivo ↗
            </a>
          ) : (
            <span className="mt-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-paper/35">
              Próximamente en línea
            </span>
          )}
        </div>
      </div>

      {/* Indicador de interacción: deja claro en la jerarquía que se explora deslizando */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex justify-center px-5">
        <div className="flex items-center gap-3 rounded-full border border-paper/15 bg-ink/55 px-5 py-2.5 backdrop-blur-sm">
          <span className="animate-pulse text-base leading-none text-amber">⟵</span>
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.3em] text-paper/90 sm:text-[11px]">
            Desliza para explorar
          </span>
          <span className="animate-pulse text-base leading-none text-amber">⟶</span>
        </div>
      </div>
    </section>
  );
}
