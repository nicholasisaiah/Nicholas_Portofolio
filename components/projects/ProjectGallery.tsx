"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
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
  zoomIn: string;
  zoomOut: string;
  resetZoom: string;
};

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;

const clamp = (val: number, min: number, max: number) => Math.min(max, Math.max(min, val));

/**
 * Lazy-loaded screenshot gallery with a keyboard-accessible lightbox
 * (focus trap, Escape to close, ArrowLeft/ArrowRight navigation,
 * and WhatsApp-style zoom + drag/pinch pan).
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
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const pointersRef = useRef(new Map<number, { x: number; y: number }>());
  const pinchStartRef = useRef<{ dist: number; zoom: number } | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);

  const imageItems = items
    .map((item, idx) => ({ ...item, idx }))
    .filter((item): item is GalleryItem & { src: string; idx: number } => item.src !== null);

  const activeImage =
    activeIndex !== null ? imageItems.find((item) => item.idx === activeIndex) ?? null : null;

  const activePos = activeImage
    ? imageItems.findIndex((item) => item.idx === activeImage.idx)
    : -1;

  function resetView() {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setDragging(false);
    pointersRef.current.clear();
    pinchStartRef.current = null;
    dragStartRef.current = null;
  }

  function clampPan(nextX: number, nextY: number, nextZoom: number) {
    if (nextZoom <= 1 || !stageRef.current) return { x: 0, y: 0 };
    const rect = stageRef.current.getBoundingClientRect();
    const maxX = ((nextZoom - 1) * rect.width) / 2;
    const maxY = ((nextZoom - 1) * rect.height) / 2;
    return {
      x: clamp(nextX, -maxX, maxX),
      y: clamp(nextY, -maxY, maxY),
    };
  }

  function applyZoom(targetZoom: number) {
    const nextZoom = clamp(Number(targetZoom.toFixed(2)), MIN_ZOOM, MAX_ZOOM);
    setZoom(nextZoom);
    setPan((prev) => clampPan(prev.x, prev.y, nextZoom));
  }

  function open(idx: number, button: HTMLButtonElement) {
    triggerRef.current = button;
    resetView();
    setActiveIndex(idx);
  }

  function close() {
    resetView();
    setActiveIndex(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }

  function step(delta: number) {
    if (imageItems.length < 2 || activePos === -1) return;
    resetView();
    const nextPos = (activePos + delta + imageItems.length) % imageItems.length;
    setActiveIndex(imageItems[nextPos]!.idx);
  }

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 2) {
      const [a, b] = Array.from(pointersRef.current.values());
      const dist = Math.hypot(a!.x - b!.x, a!.y - b!.y);
      pinchStartRef.current = { dist, zoom };
      dragStartRef.current = null;
      setDragging(false);
      return;
    }

    if (pointersRef.current.size === 1 && zoom > 1) {
      dragStartRef.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y };
      setDragging(true);
    }
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!pointersRef.current.has(e.pointerId)) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 2 && pinchStartRef.current) {
      const [a, b] = Array.from(pointersRef.current.values());
      const dist = Math.hypot(a!.x - b!.x, a!.y - b!.y);
      const ratio = dist / Math.max(1, pinchStartRef.current.dist);
      applyZoom(pinchStartRef.current.zoom * ratio);
      return;
    }

    if (pointersRef.current.size === 1 && dragStartRef.current && zoom > 1) {
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      setPan(clampPan(dragStartRef.current.panX + dx, dragStartRef.current.panY + dy, zoom));
    }
  }

  function handlePointerUp(e: React.PointerEvent<HTMLDivElement>) {
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size < 2) {
      pinchStartRef.current = null;
    }
    if (pointersRef.current.size === 0) {
      dragStartRef.current = null;
      setDragging(false);
    }
  }

  function handleDoubleClick() {
    if (zoom > 1) {
      resetView();
    } else {
      applyZoom(2);
    }
  }

  // Lock background scroll (browser + Lenis) while the lightbox is open.
  useEffect(() => {
    if (activeIndex === null) return;
    const htmlOverflow = document.documentElement.style.overflow;
    const bodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = htmlOverflow;
      document.body.style.overflow = bodyOverflow;
    };
  }, [activeIndex]);

  // Non-passive wheel listener so zooming never scrolls the page behind.
  useEffect(() => {
    const stage = stageRef.current;
    if (activeIndex === null || !stage) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopPropagation();
      const stepSize = e.deltaY < 0 ? 0.35 : -0.35;
      applyZoom(zoom + stepSize);
    };

    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, zoom]);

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
      if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        applyZoom(zoom + 0.5);
        return;
      }
      if (e.key === "-") {
        e.preventDefault();
        applyZoom(zoom - 0.5);
        return;
      }
      if (e.key === "0") {
        e.preventDefault();
        resetView();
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
  }, [activeIndex, activePos, zoom]);

  const stageCursor = zoom > 1 ? (dragging ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in";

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
            data-lenis-prevent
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-bg/90 p-3 backdrop-blur-xs md:p-8"
          >
            <motion.div
              initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              transition={reduced ? { duration: 0.15 } : { duration: dur.fast, ease }}
              className="relative flex max-h-[90dvh] w-full max-w-5xl flex-col overflow-hidden rounded-card border border-line bg-surface"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-2 sm:px-6">
                <p className="min-w-0 flex-1 truncate text-[15px] font-medium text-ink">
                  {activeImage.caption}
                </p>

                <div className="flex items-center gap-0.5 sm:gap-1">
                  <button
                    type="button"
                    onClick={() => applyZoom(zoom - 0.5)}
                    disabled={zoom <= MIN_ZOOM}
                    aria-label={labels.zoomOut}
                    className="inline-flex size-11 items-center justify-center rounded-pill text-ink hover:bg-line/60 disabled:opacity-40"
                  >
                    <ZoomOut aria-hidden className="size-4" strokeWidth={1.75} />
                  </button>

                  <button
                    type="button"
                    onClick={resetView}
                    disabled={zoom === 1 && pan.x === 0 && pan.y === 0}
                    aria-label={labels.resetZoom}
                    className="label inline-flex h-11 min-w-11 items-center justify-center gap-1 rounded-pill px-2.5 text-ink hover:bg-line/60 disabled:opacity-50"
                  >
                    <span>{Math.round(zoom * 100)}%</span>
                    {zoom > 1 && <RotateCcw aria-hidden className="size-3.5" strokeWidth={1.75} />}
                  </button>

                  <button
                    type="button"
                    onClick={() => applyZoom(zoom + 0.5)}
                    disabled={zoom >= MAX_ZOOM}
                    aria-label={labels.zoomIn}
                    className="inline-flex size-11 items-center justify-center rounded-pill text-ink hover:bg-line/60 disabled:opacity-40"
                  >
                    <ZoomIn aria-hidden className="size-4" strokeWidth={1.75} />
                  </button>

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

              <div
                ref={stageRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onDoubleClick={handleDoubleClick}
                className={`relative h-[calc(90dvh-68px)] w-full touch-none select-none overflow-hidden bg-bg ${stageCursor}`}
              >
                <div
                  style={{
                    transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                  }}
                  className={`relative h-full w-full ${
                    dragging ? "" : "transition-transform duration-150 ease-out"
                  }`}
                >
                  <Image
                    src={activeImage.src}
                    alt={activeImage.alt}
                    fill
                    sizes="90vw"
                    draggable={false}
                    className="pointer-events-none object-contain p-3 sm:p-6"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
