"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { dur, ease } from "@/lib/motion";
import { Pill } from "@/components/ui/Pill";

type Props = {
  href: string;
  coverSrc: string | null;
  coverAlt: string;
  coverPendingLabel: string;
  roleLabel: string;
  liveBadgeLabel?: string;
  period: string;
  title: string;
  summary: string;
  tech: string[];
  viewDetailLabel: string;
  cursorViewLabel: string;
};

/**
 * Interactive project card (PRD 2.4 #5):
 * - Desktop hover: image scales 1.03, arrow moves diagonally, 1px accent bottom line draws,
 *   and a "View" label follows the cursor.
 * - Touch devices: scale 0.98 tap feedback only.
 */
export function ProjectCard({
  href,
  coverSrc,
  coverAlt,
  coverPendingLabel,
  roleLabel,
  liveBadgeLabel,
  period,
  title,
  summary,
  tech,
  viewDetailLabel,
  cursorViewLabel,
}: Props) {
  const cardRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [isMouse, setIsMouse] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const cursorX = useSpring(rawX, { stiffness: 360, damping: 28, mass: 0.35 });
  const cursorY = useSpring(rawY, { stiffness: 360, damping: 28, mass: 0.35 });

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    if (reduced || e.pointerType !== "mouse") return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setIsMouse(true);
    rawX.set(e.clientX - rect.left + 14);
    rawY.set(e.clientY - rect.top + 14);
  }

  function handlePointerEnter(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType === "mouse") {
      setIsMouse(true);
      setHovered(true);
    }
  }

  function handlePointerLeave() {
    setHovered(false);
  }

  return (
    <motion.article
      ref={cardRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileTap={reduced ? undefined : { scale: 0.98 }}
      transition={{ duration: dur.fast, ease }}
      className="group relative flex flex-col overflow-hidden rounded-card border border-line bg-surface"
    >
      {/* Desktop cursor follower ("View") */}
      {!reduced && isMouse && (
        <motion.span
          aria-hidden
          style={{ x: cursorX, y: cursorY }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.9 }}
          transition={{ duration: 0.15 }}
          className="label pointer-events-none absolute top-0 left-0 z-20 hidden rounded-pill bg-accent px-3 py-1.5 text-accent-ink lg:inline-flex"
        >
          {cursorViewLabel}
        </motion.span>
      )}

      <Link
        href={href}
        className="flex flex-1 flex-col focus-visible:outline-offset-[-3px]"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-bg">
          {coverSrc ? (
            <Image
              src={coverSrc}
              alt={coverAlt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className={`object-cover ${
                reduced ? "" : "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              }`}
            />
          ) : (
            <div
              className={`flex h-full w-full items-center justify-center px-6 text-center ${
                reduced ? "" : "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              }`}
            >
              <span className="label text-muted">{coverPendingLabel}</span>
            </div>
          )}
          {liveBadgeLabel && (
            <span className="label absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-pill border border-line bg-surface/95 px-2.5 py-1 text-ink">
              <span aria-hidden className="size-2 rounded-full bg-accent" />
              {liveBadgeLabel}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="mb-3 flex items-center justify-between gap-2">
            <Pill variant="accent">{roleLabel}</Pill>
            <span className="label text-muted">{period}</span>
          </div>

          <h3 className="text-xl font-semibold text-ink">{title}</h3>

          <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{summary}</p>

          <ul className="mt-5 flex flex-wrap gap-1.5">
            {tech.slice(0, 4).map((item) => (
              <li key={item}>
                <Pill>{item}</Pill>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-[15px] font-medium text-accent">
            <span>{viewDetailLabel}</span>
            <ArrowUpRight
              aria-hidden
              className={`size-4 ${
                reduced
                  ? ""
                  : "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              }`}
              strokeWidth={1.75}
            />
          </div>
        </div>
      </Link>

      {/* 1px accent bottom border draw on hover */}
      {!reduced && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
        />
      )}
    </motion.article>
  );
}
