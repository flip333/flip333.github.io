"use client";

import { useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { EffectComposer, DotScreen, Noise } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";

function Head({ progress }: { progress: RefObject<number> }) {
  const { scene } = useGLTF("/models/head.glb");

  // Clonar, pintar mate crema, centrar en el origen y normalizar tamaño.
  const cloned = useMemo(() => {
    const c = scene.clone(true);
    c.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        m.material = new THREE.MeshStandardMaterial({
          color: "#efeae0",
          roughness: 0.85,
          metalness: 0,
        });
      }
    });
    const box = new THREE.Box3().setFromObject(c);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    c.position.sub(center);
    const s = 2.6 / Math.max(size.x, size.y, size.z);
    c.scale.setScalar(s);
    return c;
  }, [scene]);

  const ref = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (!ref.current) return;
    const p = progress.current ?? 0;
    ref.current.rotation.y =
      -0.4 + p * 1.0 + s.pointer.x * 0.4 + Math.sin(s.clock.elapsedTime * 0.25) * 0.04;
    ref.current.rotation.x = -s.pointer.y * 0.18 + p * 0.08;
  });

  return (
    <group ref={ref} position={[0, -0.1, 0]}>
      <primitive object={cloned} />
    </group>
  );
}
useGLTF.preload("/models/head.glb");

export default function BustoScene({
  progress,
}: {
  progress: RefObject<number>;
}) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 3.4], fov: 34 }}>
      <color attach="background" args={["#0b0a09"]} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 3, 4]} intensity={3} color="#ffffff" />
      <directionalLight position={[-4, 1, 2]} intensity={2.6} color="#ff3b1f" />
      <Head progress={progress} />
      <EffectComposer>
        <DotScreen blendFunction={BlendFunction.MULTIPLY} angle={1.57} scale={1.1} />
        <Noise premultiply blendFunction={BlendFunction.OVERLAY} opacity={0.22} />
      </EffectComposer>
    </Canvas>
  );
}
