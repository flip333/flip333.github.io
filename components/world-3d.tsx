"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Sparkles } from "@react-three/drei";
import { EffectComposer, DotScreen, Noise } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";

const AMBER = "#ff3b1f";
const CREAM = "#efeae0";

type Progress = { current: number };

/* The halftone bust that drifts and rotates as you scroll the whole page. */
function Bust({ progress }: { progress: Progress }) {
  const { scene } = useGLTF("/models/head.glb");
  const cloned = useMemo(() => {
    const c = scene.clone(true);
    c.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh)
        m.material = new THREE.MeshStandardMaterial({
          color: CREAM,
          roughness: 0.9,
          metalness: 0,
        });
    });
    const box = new THREE.Box3().setFromObject(c);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    c.position.sub(center);
    c.scale.setScalar(3.0 / Math.max(size.x, size.y, size.z));
    return c;
  }, [scene]);

  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    const o = progress.current;
    const g = ref.current;
    if (!g) return;
    // rotate with scroll + subtle pointer parallax + idle breathing
    g.rotation.y =
      0.2 + s.pointer.x * 0.28 + o * Math.PI * 1.1 + Math.sin(s.clock.elapsedTime * 0.2) * 0.03;
    g.rotation.x = s.pointer.y * 0.1 - o * 0.15;
    // drift from right (hero) toward center-left as you descend
    g.position.x = 1.25 - o * 1.5;
    g.position.y = -o * 0.8 + Math.sin(s.clock.elapsedTime * 0.4) * 0.04;
    const sc = 1 - o * 0.12;
    g.scale.setScalar(sc);
  });

  return (
    <group ref={ref} position={[1.25, 0, 0]}>
      <primitive object={cloned} />
    </group>
  );
}

function Rig({ progress }: { progress: Progress }) {
  const red = useRef<THREE.DirectionalLight>(null);
  useFrame(({ camera }) => {
    const o = progress.current;
    // amber light breathes through the middle of the journey
    if (red.current) red.current.intensity = 1.4 + Math.sin(o * Math.PI) * 2.6;
    // gentle camera drift keeps the world alive
    camera.position.x = Math.sin(o * Math.PI) * 0.5;
    camera.position.y = -o * 0.3;
    camera.position.z = 6 - Math.sin(o * Math.PI) * 0.6;
    camera.lookAt(0, -o * 0.4, 0);
  });
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 4, 5]} intensity={2.8} color="#ffffff" />
      <directionalLight ref={red} position={[-5, 1, 2]} intensity={2} color={AMBER} />
      <Sparkles
        count={60}
        scale={[16, 20, 6]}
        size={1.3}
        speed={0.18}
        color={AMBER}
        opacity={0.3}
      />
    </>
  );
}

useGLTF.preload("/models/head.glb");

export default function World3D() {
  const progress = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      progress.current = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <Canvas
      className="!fixed inset-0"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 38 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#0b0a09"]} />
      <Rig progress={progress} />
      <Bust progress={progress} />
      <EffectComposer>
        <DotScreen blendFunction={BlendFunction.MULTIPLY} angle={1.57} scale={1.1} />
        <Noise premultiply blendFunction={BlendFunction.OVERLAY} opacity={0.18} />
      </EffectComposer>
    </Canvas>
  );
}
