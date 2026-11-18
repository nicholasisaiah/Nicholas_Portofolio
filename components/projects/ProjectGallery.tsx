"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { Lightbox, type LightboxImage, type LightboxLabels } from "@/components/ui/Lightbox";

export type GalleryItem = {
  src: string | null;
  alt: string;
  caption: string;
};

type Labels = LightboxLabels & {
  pending: string;
  enlarge: string;
};

/** Lazy-loaded screenshot gallery wired to the shared zoomable Lightbox. */
export function ProjectGallery({
  items,
  labels,
}: {
  items: GalleryItem[];
  labels: Labels;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const images: LightboxImage[] = items.filter(
    (item): item is LightboxImage => item.src !== null
  );

  function open(src: string, button: HTMLButtonElement) {
    const pos = images.findIndex((img) => img.src === src);
    if (pos === -1) return;
    triggerRef.current = button;
    setActiveIndex(pos);
  }

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <figure
            key={item.caption}
            className="overflow-hidden rounded-card border border-line bg-surface"
          >
            {item.src ? (
              <button
                type="button"
                onClick={(e) => open(item.src!, e.currentTarget)}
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

      <Lightbox
        images={images}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onSelect={setActiveIndex}
        restoreFocusTo={triggerRef}
        labels={labels}
      />
    </>
  );
}
