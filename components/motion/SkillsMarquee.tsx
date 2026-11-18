"use client";

import { useReducedMotion } from "motion/react";
import { Pill } from "@/components/ui/Pill";

/**
 * Infinite horizontal marquee of tool names (PRD 2.4 #7).
 * Pauses on hover/focus; falls back to a static wrapped list under reduced motion.
 */
export function SkillsMarquee({
  tools,
  ariaLabel,
}: {
  tools: string[];
  ariaLabel: string;
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div
        aria-label={ariaLabel}
        className="mb-10 flex flex-wrap gap-2 rounded-card border border-line bg-surface p-4"
      >
        {tools.map((tool) => (
          <Pill key={tool}>{tool}</Pill>
        ))}
      </div>
    );
  }

  return (
    <div
      aria-label={ariaLabel}
      className="group mb-10 overflow-hidden rounded-card border border-line bg-surface py-4"
    >
      <div className="flex w-max animate-[marquee_34s_linear_infinite] group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
        {[0, 1].map((dup) => (
          <ul
            key={dup}
            aria-hidden={dup === 1 || undefined}
            className="flex shrink-0 items-center gap-2 pr-2"
          >
            {tools.map((tool) => (
              <li key={`${dup}-${tool}`}>
                <Pill>{tool}</Pill>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
