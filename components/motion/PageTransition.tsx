"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { dur, ease } from "@/lib/motion";

/** Short fade + 16px slide on route transitions (PRD 2.4 #10). */
export function PageTransition({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
      animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={reduced ? { duration: 0.15 } : { duration: dur.fast, ease }}
    >
      {children}
    </motion.div>
  );
}
