import type { CSSProperties } from "react";

type Trail = {
  top: string;
  left: string;
  w: string;
  h: string;
  color?: string;
  rot?: string;
  op?: number;
  blur?: string;
  dur?: string;
  delay?: string;
  dx?: string;
  dy?: string;
};

const AMBER = "rgba(255,122,24,0.9)";
const LIGHT = "rgba(255,158,61,0.85)";
const DEEP = "rgba(255,94,26,0.9)";

const VARIANTS: Record<string, Trail[]> = {
  a: [
    { top: "-12%", left: "-8%", w: "60vw", h: "26vw", color: AMBER, rot: "-20deg", op: 0.4, blur: "80px", dur: "22s" },
    { top: "55%", left: "58%", w: "48vw", h: "20vw", color: LIGHT, rot: "14deg", op: 0.3, blur: "90px", dur: "26s", delay: "-6s" },
  ],
  b: [
    { top: "8%", left: "62%", w: "52vw", h: "22vw", color: DEEP, rot: "18deg", op: 0.34, blur: "85px", dur: "24s" },
    { top: "68%", left: "-10%", w: "46vw", h: "18vw", color: AMBER, rot: "-16deg", op: 0.3, blur: "95px", dur: "28s", delay: "-9s" },
  ],
  c: [
    { top: "-6%", left: "30%", w: "55vw", h: "22vw", color: AMBER, rot: "-10deg", op: 0.32, blur: "90px", dur: "25s" },
    { top: "60%", left: "70%", w: "40vw", h: "18vw", color: LIGHT, rot: "22deg", op: 0.26, blur: "100px", dur: "30s", delay: "-5s" },
  ],
  hero: [
    { top: "-18%", left: "20%", w: "70vw", h: "30vw", color: AMBER, rot: "-14deg", op: 0.38, blur: "90px", dur: "24s" },
    { top: "50%", left: "-12%", w: "50vw", h: "22vw", color: DEEP, rot: "16deg", op: 0.3, blur: "100px", dur: "30s", delay: "-8s" },
    { top: "40%", left: "70%", w: "44vw", h: "18vw", color: LIGHT, rot: "-24deg", op: 0.26, blur: "110px", dur: "27s", delay: "-3s" },
  ],
};

export default function LightTrails({
  variant = "a",
  grid = false,
  className = "",
}: {
  variant?: keyof typeof VARIANTS | string;
  grid?: boolean;
  className?: string;
}) {
  const trails = VARIANTS[variant] ?? VARIANTS.a;
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden noise ${className}`}
    >
      {grid && <div className="absolute inset-0 grid-lines opacity-50" />}
      {trails.map((t, i) => (
        <span
          key={i}
          className="light-trail"
          style={
            {
              top: t.top,
              left: t.left,
              width: t.w,
              height: t.h,
              "--tr-color": t.color ?? AMBER,
              "--tr-rot": t.rot ?? "-18deg",
              "--tr-op": t.op ?? 0.4,
              "--tr-blur": t.blur ?? "80px",
              "--tr-dur": t.dur ?? "22s",
              "--tr-delay": t.delay ?? "0s",
              "--tr-dx": t.dx ?? "5%",
              "--tr-dy": t.dy ?? "-4%",
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
