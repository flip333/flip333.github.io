"use client";

import dynamic from "next/dynamic";

const World3D = dynamic(() => import("@/components/world-3d"), {
  ssr: false,
  loading: () => <div className="fixed inset-0 -z-10 bg-ink" />,
});

export default function World3DClient() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden>
      <World3D />
    </div>
  );
}
