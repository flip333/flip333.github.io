"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  ReactFlow,
  Background,
  Handle,
  Position,
  BackgroundVariant,
  type Node,
  type Edge,
  type NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { reveal, blurIn, stagger } from "@/lib/motion";

type CardData = { tag: string; title: string; desc: string; strong?: boolean };

function FlowCard({ data }: NodeProps) {
  const d = data as CardData;
  return (
    <div style={{ perspective: 700 }}>
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
      <motion.div
        whileHover={{ rotateX: 7, rotateY: -8, scale: 1.04 }}
        transition={{ type: "spring", stiffness: 220, damping: 16 }}
        style={{ transformStyle: "preserve-3d" }}
        className={`w-[176px] rounded-xl border px-4 py-3 ${
          d.strong
            ? "border-amber/60 bg-amber/10"
            : "border-paper/15 bg-ink-soft"
        }`}
      >
        <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-amber">
          {d.tag}
        </p>
        <p className="mt-1 font-display text-lg uppercase leading-none tracking-tight text-paper">
          {d.title}
        </p>
        <p className="mt-1.5 text-[11px] leading-snug text-muted">{d.desc}</p>
      </motion.div>
    </div>
  );
}

const NODES: Node[] = [
  { id: "idea", type: "card", position: { x: 0, y: 220 }, data: { tag: "Entra", title: "Tu reto", desc: "Empezamos por lo que necesitas." } },
  { id: "estrategia", type: "card", position: { x: 250, y: 220 }, data: { tag: "Rumbo", title: "Estrategia", desc: "Le damos dirección y foco." } },
  { id: "ia", type: "card", position: { x: 540, y: 20 }, data: { tag: "Ejecuta", title: "IA & Agentes", desc: "Agentes que hacen el trabajo." } },
  { id: "contenido", type: "card", position: { x: 540, y: 160 }, data: { tag: "Produce", title: "Contenido", desc: "Piezas en varios formatos." } },
  { id: "auto", type: "card", position: { x: 540, y: 300 }, data: { tag: "Conecta", title: "Automatización", desc: "Lo repetitivo, en automático." } },
  { id: "dev", type: "card", position: { x: 540, y: 440 }, data: { tag: "Construye", title: "Desarrollo", desc: "Lo vuelvo producto real." } },
  { id: "resultado", type: "card", position: { x: 840, y: 220 }, data: { tag: "Sale", title: "Un sistema", desc: "Que funciona y crece.", strong: true } },
];

const edge = (source: string, target: string): Edge => ({
  id: `${source}-${target}`,
  source,
  target,
  type: "smoothstep",
  animated: true,
  style: { stroke: "#ff3b1f", strokeWidth: 1.4 },
});

const EDGES: Edge[] = [
  edge("idea", "estrategia"),
  edge("estrategia", "ia"),
  edge("estrategia", "contenido"),
  edge("estrategia", "auto"),
  edge("estrategia", "dev"),
  edge("ia", "resultado"),
  edge("contenido", "resultado"),
  edge("auto", "resultado"),
  edge("dev", "resultado"),
];

const CREDENCIALES = [
  "Magíster en Contenidos Digitales · U. Tadeo",
  "Agentes de IA · Gamecode",
  "Desarrollo con Azure OpenAI · Microsoft",
  "Desarrollo Web · IBM",
  "Transmedia · MinTIC",
  "Python · Domestika",
];

export default function Flujos() {
  const nodeTypes = useMemo(() => ({ card: FlowCard }), []);

  return (
    <section
      id="aporto"
      className="grain relative border-t border-white/10 px-6 py-28 md:px-12 md:py-36"
    >
      <motion.p
        variants={reveal}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-15%" }}
        className="mb-8 font-mono text-xs uppercase tracking-[0.3em] text-muted"
      >
        [ 02 — Para que te hagas una idea ]
      </motion.p>

      <motion.h2
        variants={blurIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-15%" }}
        className="font-display uppercase leading-[0.92] tracking-[0.01em] text-[clamp(2rem,7vw,5.5rem)]"
      >
        Para que te <span className="text-amber">hagas una idea</span>
      </motion.h2>

      <motion.p
        variants={reveal}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-15%" }}
        className="mt-6 max-w-xl text-base text-paper/70"
      >
        Tócalo, arrástralo, míralo moverse. No te cuento lo que hago — te muestro
        cómo se conecta: de tu reto a un sistema que funciona.
      </motion.p>

      <motion.div
        variants={reveal}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-10%" }}
        className="mt-12 h-[520px] w-full overflow-hidden rounded-2xl border border-white/10 bg-ink md:h-[600px]"
      >
        <ReactFlow
          nodes={NODES}
          edges={EDGES}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.18 }}
          minZoom={0.4}
          maxZoom={1.6}
          zoomOnScroll={false}
          panOnScroll={false}
          preventScrolling={false}
          panOnDrag={false}
          nodesConnectable={false}
          proOptions={{ hideAttribution: false }}
        >
          <Background variant={BackgroundVariant.Dots} gap={26} size={1} color="#2a2622" />
        </ReactFlow>
      </motion.div>

      <motion.p
        variants={reveal}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-10%" }}
        className="mt-16 mb-6 font-mono text-xs uppercase tracking-[0.2em] text-muted"
      >
        Formación & certificaciones
      </motion.p>
      <motion.div
        variants={stagger(0.06)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-10%" }}
        className="flex flex-wrap gap-3"
      >
        {CREDENCIALES.map((c) => (
          <motion.span
            key={c}
            variants={reveal}
            className="rounded-full border border-paper/15 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-paper/75"
          >
            {c}
          </motion.span>
        ))}
      </motion.div>
    </section>
  );
}
