"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { ReactNode } from "react";

/**
 * Subtle parallax fade while scrolling away from the hero.
 * The staggered entrance is pure CSS ([data-hero-item] in globals.css),
 * so it runs before hydration without flashing.
 */
export function HeroMotion({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 80]);
  const opacity = useTransform(scrollY, [0, 500], [1, reduce ? 1 : 0.2]);

  return <motion.div style={{ y, opacity }}>{children}</motion.div>;
}
