"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";
import { dur, ease } from "@/lib/motion";

export type TimelineEntry = {
  key: string;
  role: string;
  org: string;
  period: string;
  description: string;
};

/**
 * Experience timeline with scroll-linked vertical line (useScroll + scaleY)
 * and per-entry fade-in (PRD 2.4 #8).
 */
export function ExperienceTimeline({
  heading,
  items,
}: {
  heading: string;
  items: TimelineEntry[];
}) {
  const listRef = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 80%", "end 60%"],
  });

  return (
    <div>
      <h3 className="label mb-6 text-accent">{heading}</h3>
      <ol ref={listRef} className="relative space-y-8 pl-6">
        {/* Background track */}
        <span
          aria-hidden
          className="absolute top-2 bottom-2 left-0 w-px bg-line"
        />
        {/* Scroll-linked accent progress line */}
        <motion.span
          aria-hidden
          style={reduced ? undefined : { scaleY: scrollYProgress }}
          className="absolute top-2 bottom-2 left-0 w-px origin-top bg-accent"
        />

        {items.map((item) => (
          <motion.li
            key={item.key}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={reduced ? { duration: 0.15 } : { duration: dur.base, ease }}
            className="relative"
          >
            <span
              aria-hidden
              className="absolute -left-[29px] top-1.5 size-2.5 rounded-full border-2 border-accent bg-bg"
            />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="text-lg font-semibold text-ink">{item.role}</h4>
              <span className="label text-muted">{item.period}</span>
            </div>
            <p className="mt-0.5 text-[15px] font-medium text-muted">{item.org}</p>
            <p className="mt-2 max-w-[65ch] text-[15px] leading-relaxed text-ink">
              {item.description}
            </p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
