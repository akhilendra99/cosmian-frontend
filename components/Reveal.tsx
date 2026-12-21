"use client";

import { motion, useReducedMotion } from "framer-motion";

interface RevealProps { children: React.ReactNode; className?: string; delay?: number }

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={false}
    whileInView={reduced ? undefined : { opacity: [0.65, 1], y: [10, 0] }}
    viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.55, delay, ease: "easeOut" }}>
    {children}
  </motion.div>;
}
