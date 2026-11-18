"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Maximize2 } from "lucide-react";
import { Lightbox, type LightboxLabels } from "@/components/ui/Lightbox";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

export type CertificateCardData = {
  title: string;
  issuer: string;
  date: string;
  description: string;
  verifyUrl: string | null;
  imageSrc: string;
  imageAlt: string;
};

type Labels = LightboxLabels & {
  verify: string;
  enlarge: string;
};

export function CertificatesGrid({
  items,
  labels,
}: {
  items: CertificateCardData[];
  labels: Labels;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const lightboxImages = items.map((c) => ({
    src: c.imageSrc,
    alt: c.imageAlt,
    caption: `${c.title} — ${c.issuer}`,
  }));

  return (
    <>
      <RevealGroup className="grid gap-4 md:grid-cols-2">
        {items.map((cert, idx) => (
          <RevealItem key={cert.title} className="h-full">
            <article className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface">
              <button
                type="button"
                onClick={(e) => {
                  triggerRef.current = e.currentTarget;
                  setActiveIndex(idx);
                }}
                aria-label={`${labels.enlarge}: ${cert.title}`}
                className="group relative block aspect-[16/10] w-full overflow-hidden border-b border-line bg-bg text-left focus-visible:outline-offset-[-3px]"
              >
                <Image
                  src={cert.imageSrc}
                  alt={cert.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain p-3"
                />
                <span
                  aria-hidden
                  className="absolute right-3 bottom-3 inline-flex size-11 items-center justify-center rounded-pill border border-line bg-surface/90 text-ink opacity-90 group-hover:opacity-100"
                >
                  <Maximize2 className="size-4" strokeWidth={1.75} />
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="label text-muted">{cert.issuer}</p>
                    <p className="label text-muted">{cert.date}</p>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-ink">{cert.title}</h3>
                  <p className="mt-2 text-[15px] text-muted">{cert.description}</p>
                </div>

                {cert.verifyUrl && (
                  <div className="mt-5 pt-2">
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-accent hover:underline"
                    >
                      <span>{labels.verify}</span>
                      <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.75} />
                    </a>
                  </div>
                )}
              </div>
            </article>
          </RevealItem>
        ))}
      </RevealGroup>

      <Lightbox
        images={lightboxImages}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onSelect={setActiveIndex}
        restoreFocusTo={triggerRef}
        labels={labels}
      />
    </>
  );
}
