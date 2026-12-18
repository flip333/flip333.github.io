"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function StatusBar() {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleTimeString("es-CO", { hour12: false });
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.7 }}
      className="flex w-full flex-wrap items-center justify-between gap-y-2 border-t border-white/10 px-6 py-4 font-mono text-[10px] uppercase tracking-[0.22em] text-muted md:px-12 md:text-xs"
    >
      <span>[ Bogotá, Colombia ]</span>
      <span className="flex items-center gap-2">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal" />
        Abierto a nuevas oportunidades
      </span>
      <span className="tabular-nums text-paper">{time}</span>
      <span className="hidden md:inline">Diseño · Código · IA</span>
    </motion.div>
  );
}
