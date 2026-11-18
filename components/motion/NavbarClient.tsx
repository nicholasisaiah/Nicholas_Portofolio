"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { dur, ease } from "@/lib/motion";

type NavLink = {
  id: string;
  href: string;
  label: string;
};

type Props = {
  logo: ReactNode;
  links: NavLink[];
  navLabel: string;
  rightSlot: ReactNode;
};

/**
 * Sticky navbar that hides on scroll down and returns on scroll up,
 * with a shared-layoutId active-section pill (PRD 2.4 #3).
 */
export function NavbarClient({ logo, links, navLabel, rightSlot }: Props) {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (reduced) return;
    const prev = scrollY.getPrevious() ?? 0;
    if (latest > 80 && latest > prev + 4) {
      setHidden(true);
    } else if (latest < prev - 4 || latest <= 80) {
      setHidden(false);
    }
  });

  useEffect(() => {
    const elements = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [links]);

  return (
    <motion.header
      initial={false}
      animate={reduced ? undefined : { y: hidden ? "-100%" : "0%" }}
      transition={{ duration: dur.fast, ease }}
      className="sticky top-0 z-40 border-b border-line bg-bg"
    >
      <div className="container-content flex h-(--nav-h) items-center justify-between gap-4">
        {logo}

        <nav aria-label={navLabel} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.href} className="relative">
                  <Link
                    href={link.href}
                    className={`relative z-10 inline-flex h-11 items-center rounded-pill px-3 text-[15px] ${
                      isActive ? "font-medium text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={reduced ? undefined : "nav-active-pill"}
                        transition={{ duration: dur.fast, ease }}
                        aria-hidden
                        className="absolute inset-x-0 inset-y-1.5 -z-10 rounded-pill border border-line bg-surface"
                      />
                    )}
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {rightSlot}
      </div>
    </motion.header>
  );
}
