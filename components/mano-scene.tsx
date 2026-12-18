"use client";

import { useRef, type RefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

function HandPlane({ progress }: { progress: RefObject<number> }) {
  const tex = useTexture("/img/world/dzp-mano-02.jpg");
  const ref = useRef<THREE.Mesh>(null);
  useFrame((s) => {
    if (!ref.current) return;
    const p = progress.current ?? 0;
    ref.current.rotation.y = -0.45 + p * 0.9 + s.pointer.x * 0.3;
    ref.current.rotation.x = -s.pointer.y * 0.1 + p * 0.05;
    const sc = 1.45 + p * 0.55;
    ref.current.scale.set(sc, sc, sc);
    ref.current.position.y = -0.1 + p * 0.3;
  });
  return (
    <mesh ref={ref}>
      <planeGeometry args={[1, 1.79]} />
      <meshBasicMaterial map={tex} toneMapped={false} />
    </mesh>
  );
}
useTexture.preload("/img/world/dzp-mano-02.jpg");

export default function ManoScene({
  progress,
}: {
  progress: RefObject<number>;
}) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 3.2], fov: 38 }}>
      <color attach="background" args={["#0b0a09"]} />
      <HandPlane progress={progress} />
    </Canvas>
  );
}
