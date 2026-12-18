"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

const TEXT =
  "Todo empieza con una idea. Mi trabajo es convertirla en un sistema que funciona — estrategia, contenido, IA y código, moviéndose como uno solo.";

function Word({
  children,
  range,
  progress,
}: {
  children: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <span className="mr-[0.26em] inline-block">
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  );
}

export default function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.1"],
  });
  const words = TEXT.split(" ");

  return (
    <section
      ref={ref}
      className="relative px-6 py-36 md:px-12 md:py-56"
    >
      <p className="mx-auto max-w-5xl font-display uppercase leading-[1.08] tracking-[0.01em] text-[clamp(1.5rem,4.6vw,3.6rem)] text-paper">
        {words.map((w, i) => {
          const start = i / words.length;
          const end = start + 1 / words.length;
          return (
            <Word key={`${w}-${i}`} range={[start, end]} progress={scrollYProgress}>
              {w}
            </Word>
          );
        })}
      </p>
    </section>
  );
}
