"use client";

/* Subtle looping texture video used as a background layer.
   Heavily filtered + blended so any source reads as on-brand grain. */
export default function TextureVideo({
  src = "/video/texture-grain.mp4",
  opacity = 0.14,
  blend = "screen",
  className = "",
}: {
  src?: string;
  opacity?: number;
  blend?: React.CSSProperties["mixBlendMode"];
  className?: string;
}) {
  return (
    <video
      autoPlay
      loop
      muted
      playsInline
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${className}`}
      style={{
        opacity,
        mixBlendMode: blend,
        filter: "grayscale(1) contrast(1.15) brightness(1.1)",
      }}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
