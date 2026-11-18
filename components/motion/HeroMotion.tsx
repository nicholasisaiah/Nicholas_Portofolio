"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { dur, ease, stagger } from "@/lib/motion";

type Props = {
  status: ReactNode;
  headline: string;
  accentWord: string;
  sub: ReactNode;
  actions: ReactNode;
  portrait?: ReactNode;
  scrollHint: ReactNode;
};

/** Split headline into natural phrase lines at punctuation boundaries. */
function splitHeadlineLines(headline: string): string[] {
  const parts = headline.split(/(?<=[.,])\s+/).filter(Boolean);
  return parts.length > 0 ? parts : [headline];
}

function LineWithAccent({
  line,
  accentWord,
  underlineDelay,
  reduced,
}: {
  line: string;
  accentWord: string;
  underlineDelay: number;
  reduced: boolean | null;
}) {
  const idx = line.indexOf(accentWord);
  if (idx === -1) return <>{line}</>;

  const before = line.slice(0, idx);
  const after = line.slice(idx + accentWord.length);

  return (
    <>
      {before}
      <span className="relative inline-block">
        <span>{accentWord}</span>
        <motion.span
          aria-hidden
          initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={
            reduced
              ? { duration: 0.15 }
              : { duration: dur.base, ease, delay: underlineDelay }
          }
          className="absolute inset-x-0 bottom-[0.06em] h-[3px] origin-left rounded-full bg-accent"
        />
      </span>
      {after}
    </>
  );
}

/**
 * Hero intro choreography (PRD 2.4 #1):
 * - Headline lines masked, sliding up 100% -> 0 (dur.slow, stagger 0.08)
 * - Accent word underline draws left-to-right after headline reveal
 * - Sub-text and buttons fade up after the headline
 */
export function HeroMotion({
  status,
  headline,
  accentWord,
  sub,
  actions,
  portrait,
  scrollHint,
}: Props) {
  const reduced = useReducedMotion();
  const lines = splitHeadlineLines(headline);
  const headlineEndDelay = reduced ? 0.05 : (lines.length - 1) * stagger + dur.slow * 0.72;

  return (
    <>
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className={portrait ? "lg:col-span-9" : "lg:col-span-11"}>
          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={reduced ? { duration: 0.15 } : { duration: dur.base, ease }}
          >
            {status}
          </motion.div>

          <h1 id="hero-title" className="max-w-[18ch] text-hero font-semibold text-ink">
            {lines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
                <motion.span
                  className="block"
                  initial={reduced ? { opacity: 0 } : { y: "100%" }}
                  animate={reduced ? { opacity: 1 } : { y: "0%" }}
                  transition={
                    reduced
                      ? { duration: 0.15 }
                      : { duration: dur.slow, ease, delay: i * stagger }
                  }
                >
                  <LineWithAccent
                    line={line}
                    accentWord={accentWord}
                    underlineDelay={headlineEndDelay}
                    reduced={reduced}
                  />
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={
              reduced
                ? { duration: 0.15 }
                : { duration: dur.base, ease, delay: headlineEndDelay + 0.08 }
            }
          >
            {sub}
          </motion.div>

          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={
              reduced
                ? { duration: 0.15 }
                : { duration: dur.base, ease, delay: headlineEndDelay + 0.18 }
            }
          >
            {actions}
          </motion.div>
        </div>

        {portrait && (
          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={
              reduced
                ? { duration: 0.15 }
                : { duration: dur.base, ease, delay: headlineEndDelay + 0.12 }
            }
            className="lg:col-span-3 lg:justify-self-end"
          >
            {portrait}
          </motion.div>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={
          reduced
            ? { duration: 0.15 }
            : { duration: dur.base, ease, delay: headlineEndDelay + 0.3 }
        }
        className="mt-16 md:mt-24"
      >
        {scrollHint}
      </motion.div>
    </>
  );
}
