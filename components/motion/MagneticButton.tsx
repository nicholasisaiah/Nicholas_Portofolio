"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

/**
 * Subtle magnetic hover on desktop primary CTAs (max 6px displacement, PRD 2.4 #9).
 * Disabled on touch devices and when prefers-reduced-motion is enabled.
 */
export function MagneticButton({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 300, damping: 24, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 300, damping: 24, mass: 0.4 });

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduced || e.pointerType !== "mouse") return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 6;
    const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 6;
    rawX.set(Math.max(-6, Math.min(6, dx)));
    rawY.set(Math.max(-6, Math.min(6, dy)));
  }

  function handlePointerLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <motion.div
      ref={ref}
      style={reduced ? undefined : { x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={className ? `inline-block ${className}` : "inline-block"}
    >
      {children}
    </motion.div>
  );
}
