"use client";
import { motion, useReducedMotion } from "motion/react";

export function AmbientBackground() {
  const reduce = useReducedMotion();
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <motion.div
        className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-copper/30 blur-3xl"
        animate={reduce ? undefined : { x: [0, 40, -10, 0], y: [0, 20, 40, 0], scale: [1, 1.1, 0.95, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[-5%] top-1/4 h-96 w-96 rounded-full bg-sea-mist/25 blur-3xl"
        animate={reduce ? undefined : { x: [0, -30, 10, 0], y: [0, 30, -20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-white/10 blur-3xl"
        animate={reduce ? undefined : { y: [0, -25, 0], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,.25)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.25)_1px,transparent_1px)] [background-size:48px_48px]" />
    </div>
  );
}
