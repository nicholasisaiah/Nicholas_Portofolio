"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { dur, ease } from "@/lib/motion";

export type GalleryItem = {
  src: string | null;
  alt: string;
  caption: string;
};

type Labels = {
  pending: string;
  enlarge: string;
  close: string;
  previous: string;
  next: string;
};

/**
 * Lazy-loaded screenshot gallery with a keyboard-accessible lightbox
 * (focus trap, Escape to close, ArrowLeft/ArrowRight navigation, focus restore).
 */
export function ProjectGallery({
  items,
  labels,
}: {
  items: GalleryItem[];
  labels: Labels;
}) {
  const reduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const imageItems = items
    .map((item, idx) => ({ ...item, idx }))
    .filter((item): item is GalleryItem & { src: string; idx: number } => item.src !== null);

  const activeImage =
    activeIndex !== null ? imageItems.find((item) => item.idx === activeIndex) ?? null : null;

  const activePos = activeImage
    ? imageItems.findIndex((item) => item.idx === activeImage.idx)
    : -1;

  function open(idx: number, button: HTMLButtonElement) {
    triggerRef.current = button;
    setActiveIndex(idx);
  }

  function close() {
    setActiveIndex(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }

  function step(delta: number) {
    if (imageItems.length < 2 || activePos === -1) return;
    const nextPos = (activePos + delta + imageItems.length) % imageItems.length;
    setActiveIndex(imageItems[nextPos]!.idx);
  }

  useEffect(() => {
    if (activeIndex === null) return;

    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        step(-1);
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        step(1);
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0]!;
        const last = focusable[focusable.length - 1]!;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, activePos]);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((item, idx) => (
          <figure
            key={item.caption}
            className="overflow-hidden rounded-card border border-line bg-surface"
          >
            {item.src ? (
              <button
                type="button"
                onClick={(e) => open(idx, e.currentTarget)}
                aria-label={`${labels.enlarge}: ${item.caption}`}
                className="group relative block aspect-[16/10] w-full overflow-hidden border-b border-line bg-bg text-left focus-visible:outline-offset-[-3px]"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-contain p-2"
                />
                <span
                  aria-hidden
                  className="absolute right-3 bottom-3 inline-flex size-11 items-center justify-center rounded-pill border border-line bg-surface/90 text-ink opacity-90 group-hover:opacity-100"
                >
                  <Maximize2 className="size-4" strokeWidth={1.75} />
                </span>
              </button>
            ) : (
              <div className="flex aspect-[16/10] w-full items-center justify-center border-b border-line bg-bg px-6 text-center">
                <span className="label text-muted">{labels.pending}</span>
              </div>
            )}
            <figcaption className="px-5 py-3.5 text-[15px] text-muted">{item.caption}</figcaption>
          </figure>
        ))}
      </div>

      <AnimatePresence>
        {activeImage && (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={activeImage.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={reduced ? { duration: 0.15 } : { duration: dur.fast, ease }}
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-bg/90 p-4 backdrop-blur-xs md:p-8"
          >
            <motion.div
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              transition={reduced ? { duration: 0.15 } : { duration: dur.fast, ease }}
              className="relative flex max-h-[90dvh] w-full max-w-5xl flex-col overflow-hidden rounded-card border border-line bg-surface"
            >
              <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-2.5 sm:px-6">
                <p className="text-[15px] font-medium text-ink">{activeImage.caption}</p>
                <div className="flex items-center gap-1">
                  {imageItems.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => step(-1)}
                        aria-label={labels.previous}
                        className="inline-flex size-11 items-center justify-center rounded-pill text-ink hover:bg-line/60"
                      >
                        <ChevronLeft aria-hidden className="size-5" strokeWidth={1.75} />
                      </button>
                      <button
                        type="button"
                        onClick={() => step(1)}
                        aria-label={labels.next}
                        className="inline-flex size-11 items-center justify-center rounded-pill text-ink hover:bg-line/60"
                      >
                        <ChevronRight aria-hidden className="size-5" strokeWidth={1.75} />
                      </button>
                    </>
                  )}
                  <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={close}
                    aria-label={labels.close}
                    className="inline-flex size-11 items-center justify-center rounded-pill text-ink hover:bg-line/60"
                  >
                    <X aria-hidden className="size-5" strokeWidth={1.75} />
                  </button>
                </div>
              </div>

              <div className="relative h-[calc(90dvh-68px)] w-full bg-bg">
                <Image
                  src={activeImage.src}
                  alt={activeImage.alt}
                  fill
                  sizes="90vw"
                  className="object-contain p-3 sm:p-6"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
