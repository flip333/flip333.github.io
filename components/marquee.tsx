"use client";

import { motion } from "framer-motion";

export default function Marquee({
  items,
  duration = 28,
  reverse = false,
}: {
  items: string[];
  duration?: number;
  reverse?: boolean;
}) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden">
      <motion.div
        className="flex w-max items-center"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ duration, ease: "linear", repeat: Infinity }}
      >
        {row.map((t, i) => (
          <span
            key={i}
            className="mx-5 flex items-center gap-5 font-mono text-sm uppercase tracking-[0.22em] text-muted"
          >
            {t}
            <span className="text-[10px] text-amber">✦</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
