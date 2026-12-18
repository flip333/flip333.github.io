"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ScrollControls,
  Scroll,
  useScroll,
  useGLTF,
  useTexture,
  Text,
  Sparkles,
} from "@react-three/drei";
import { EffectComposer, DotScreen, Noise } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";
import Magnetic from "@/components/magnetic";
import StatusBar from "@/components/status-bar";

const AMBER = "#ff3b1f";
const CREAM = "#efeae0";

/* ---------- 3D ---------- */

function Bust() {
  const { scene } = useGLTF("/models/head.glb");
  const cloned = useMemo(() => {
    const c = scene.clone(true);
    c.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh)
        m.material = new THREE.MeshStandardMaterial({
          color: CREAM,
          roughness: 0.85,
          metalness: 0,
        });
    });
    const box = new THREE.Box3().setFromObject(c);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    c.position.sub(center);
    c.scale.setScalar(2.9 / Math.max(size.x, size.y, size.z));
    return c;
  }, [scene]);

  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (ref.current)
      ref.current.rotation.y =
        0.25 + s.pointer.x * 0.35 + Math.sin(s.clock.elapsedTime * 0.2) * 0.05;
  });
  return (
    <group ref={ref} position={[1.1, 0, 0]}>
      <primitive object={cloned} />
    </group>
  );
}

function Hand() {
  const tex = useTexture("/img/world/dzp-mano-02.jpg");
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    if (ref.current)
      ref.current.rotation.y =
        -0.3 + s.pointer.x * 0.25 + Math.sin(s.clock.elapsedTime * 0.25) * 0.08;
  });
  return (
    <mesh ref={ref} position={[1.0, -8.5, 0]} scale={3}>
      <planeGeometry args={[1, 1.79]} />
      <meshBasicMaterial map={tex} toneMapped={false} />
    </mesh>
  );
}

function GhostWord({
  children,
  y,
}: {
  children: string;
  y: number;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (ref.current)
      ref.current.rotation.z = Math.sin(s.clock.elapsedTime * 0.15 + y) * 0.04;
  });
  return (
    <group ref={ref} position={[-0.2, y, -2.5]}>
      <Text
        fontSize={2.3}
        color={CREAM}
        anchorX="center"
        anchorY="middle"
        fillOpacity={0.12}
        letterSpacing={-0.02}
      >
        {children}
      </Text>
    </group>
  );
}

function World() {
  const scroll = useScroll();
  const group = useRef<THREE.Group>(null);
  const red = useRef<THREE.DirectionalLight>(null);
  useFrame(({ camera }) => {
    const o = scroll.offset;
    if (group.current) group.current.position.y = o * 8.5;
    if (red.current) red.current.intensity = 1.8 + Math.sin(o * Math.PI) * 2.2;
    camera.position.x = Math.sin(o * Math.PI) * 0.4;
    camera.position.z = 6 - Math.sin(o * Math.PI) * 0.7;
    camera.lookAt(0, 0, 0);
  });
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 4, 5]} intensity={3} color="#ffffff" />
      <directionalLight ref={red} position={[-5, 1, 2]} intensity={2} color={AMBER} />
      <Sparkles count={70} scale={[14, 18, 6]} size={1.4} speed={0.2} color={AMBER} opacity={0.35} />
      <group ref={group}>
        <Bust />
        <GhostWord y={-2.6}>IDEA</GhostWord>
        <GhostWord y={-4.6}>SISTEMA</GhostWord>
        <GhostWord y={-6.6}>REAL</GhostWord>
        <Hand />
      </group>
    </>
  );
}
useGLTF.preload("/models/head.glb");
useTexture.preload("/img/world/dzp-mano-02.jpg");

/* ---------- HTML overlay ---------- */

function Sections() {
  return (
    <div className="w-screen text-paper">
      <section className="grain relative flex h-screen flex-col justify-between px-6 py-16 md:px-12 md:py-20">
        <div className="pt-10">
          <p className="mb-5 font-mono text-xs uppercase tracking-[0.3em] text-muted">
            <span className="text-amber">●</span>&nbsp;&nbsp;Estrategia digital · IA · Contenido · Desarrollo
          </p>
          <h1 className="font-display uppercase leading-[0.85] tracking-[0.005em] text-[clamp(2.6rem,10vw,9rem)]">
            Pienso la
            <br />
            estrategia
            <br />
            y también
            <br />
            <span className="text-amber">la construyo</span>
          </h1>
          <p className="mt-7 max-w-md text-base leading-relaxed text-paper/80 md:text-lg">
            Un perfil que une estrategia, contenido y código — y busca el equipo
            donde eso sume.
          </p>
          <div className="mt-8 flex items-center gap-6">
            <Magnetic>
              <span className="inline-flex items-center gap-3 rounded-full bg-amber px-7 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-ink">
                Baja para recorrerlo ↓
              </span>
            </Magnetic>
          </div>
        </div>
        <StatusBar />
      </section>

      <section className="flex h-screen flex-col justify-center px-6 md:px-12">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-muted">
          [ 01 — Lo que hago ]
        </p>
        <h2 className="max-w-xl font-display uppercase leading-[0.9] tracking-[0.01em] text-[clamp(2.2rem,8vw,6rem)]">
          Llevo las ideas <span className="text-amber">a lo real</span>
        </h2>
        <p className="mt-6 max-w-sm text-base leading-relaxed text-paper/75">
          Pienso, diseño y construyo — de la estrategia al código. Sigue bajando
          y mira cómo una idea toma forma.
        </p>
      </section>

      <section className="flex h-screen flex-col justify-center px-6 md:px-12">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-muted">
          [ 02 — El alcance ]
        </p>
        <h2 className="max-w-2xl font-display uppercase leading-[0.9] tracking-[0.01em] text-[clamp(2rem,7vw,5.5rem)]">
          Una idea entra, <span className="text-amber">un sistema sale</span>
        </h2>
        <p className="mt-6 max-w-md text-base leading-relaxed text-paper/75">
          Estrategia, IA, contenido y desarrollo conectados: menos trabajo
          manual, más resultados.
        </p>
      </section>

      <section
        id="contacto"
        className="grain flex h-screen flex-col justify-center px-6 md:px-12"
      >
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-muted">
          [ 03 — El siguiente paso ]
        </p>
        <h2 className="font-display uppercase leading-[0.88] tracking-tight text-[clamp(2.75rem,10vw,8rem)]">
          ¿Construimos
          <br />
          <span className="text-amber">algo juntos?</span>
        </h2>
        <p className="mt-7 max-w-xl text-base leading-relaxed text-paper/80">
          Tráeme una idea, un reto o una vacante. Escríbeme y arrancamos.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="mailto:Santiago.digital333@gmail.com"
            className="rounded-full bg-amber px-8 py-4 font-mono text-xs uppercase tracking-[0.18em] text-ink"
          >
            Escríbeme →
          </a>
          <a
            href="https://www.behance.net/flipa1"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-paper/25 px-7 py-4 font-mono text-xs uppercase tracking-[0.16em] text-paper hover:border-amber hover:text-amber"
          >
            Portafolio audiovisual ↗
          </a>
          <a
            href="/cv-santiago-munoz.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-paper/25 px-7 py-4 font-mono text-xs uppercase tracking-[0.16em] text-paper hover:border-amber hover:text-amber"
          >
            Descargar CV ↓
          </a>
        </div>
        <p className="mt-16 font-mono text-[10px] uppercase tracking-[0.2em] text-muted/70">
          © 2026 Santiago Muñoz · Bogotá, Colombia
        </p>
      </section>
    </div>
  );
}

/* ---------- Experience ---------- */

export default function Experience() {
  return (
    <Canvas
      className="!fixed inset-0"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 38 }}
      gl={{ antialias: true }}
    >
      <color attach="background" args={["#0b0a09"]} />
      <ScrollControls pages={4} damping={0.28}>
        <World />
        <EffectComposer>
          <DotScreen blendFunction={BlendFunction.MULTIPLY} angle={1.57} scale={1.1} />
          <Noise premultiply blendFunction={BlendFunction.OVERLAY} opacity={0.2} />
        </EffectComposer>
        <Scroll html style={{ width: "100%" }}>
          <Sections />
        </Scroll>
      </ScrollControls>
    </Canvas>
  );
}
