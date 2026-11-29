"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/** Fixed, GPU-friendly ambient background: grid, drifting glows and grain. */
export function Background() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1200], [0, reduce ? 0 : -160]);
  const y2 = useTransform(scrollY, [0, 1200], [0, reduce ? 0 : -80]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="grid-bg absolute inset-0" />
      <motion.div style={{ y: y1 }} className="absolute -top-40 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2">
        <div className="animate-blob h-full w-full rounded-full bg-[radial-gradient(circle,rgb(124_124_255/0.22),transparent_65%)] blur-2xl" />
      </motion.div>
      <motion.div style={{ y: y2 }} className="absolute top-40 -right-40 h-[30rem] w-[30rem]">
        <div className="animate-blob h-full w-full rounded-full bg-[radial-gradient(circle,rgb(167_139_250/0.14),transparent_65%)] blur-2xl [animation-delay:-8s]" />
      </motion.div>
      <div className="noise absolute inset-0 opacity-[0.035] mix-blend-overlay" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-bg to-transparent" />
    </div>
  );
}
