"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import type { Locale } from "@/lib/i18n";
import { ease } from "@/lib/motion";

type Props = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  lang: Locale;
};

function formatNumber(n: number, decimals: number | undefined, lang: Locale) {
  const localeCode = lang === "id" ? "id-ID" : "en-US";
  return new Intl.NumberFormat(localeCode, {
    minimumFractionDigits: decimals ?? 0,
    maximumFractionDigits: decimals ?? 0,
  }).format(n);
}

/**
 * Counts up once when 20% visible (~1.2s, ease-out, PRD 2.4 #6).
 * Shows the final value immediately under prefers-reduced-motion.
 */
export function MetricCounter({ value, decimals, prefix, suffix, lang }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState<number>(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (reduced || !inView || hasAnimated.current) return;
    hasAnimated.current = true;

    const controls = animate(0, value, {
      duration: 1.2,
      ease,
      onUpdate: (latest) => setDisplay(latest),
      onComplete: () => setDisplay(value),
    });

    return () => controls.stop();
  }, [inView, reduced, value]);

  const shown = reduced ? value : display;

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {formatNumber(shown, decimals, lang)}
      {suffix}
    </span>
  );
}
