"use client";

import { useState } from "react";
import { GalleryLightbox } from "@/components/gallery/gallery-lightbox";
import { HcbImage } from "@/components/ui/hcb-image";
import type { PropertyGalleryImage } from "@/lib/property-management-gallery-section";

const SPANS = [
  "md:col-span-1 md:row-span-3 sm:col-span-1 sm:row-span-2",
  "md:col-span-2 md:row-span-2 col-span-1 sm:col-span-2 sm:row-span-2",
  "md:col-span-1 md:row-span-3 sm:col-span-2 sm:row-span-2",
  "md:col-span-2 md:row-span-2 sm:col-span-1 sm:row-span-2",
  "md:col-span-1 md:row-span-1 md:col-start-4 md:row-start-4",
  "md:col-span-1 md:row-span-1 md:col-start-1 md:row-start-4",
] as const;

/** Thumbnail grid for city and service pages. Photos are sized for the tile, not the full original file. */
export function ServicePageBentoGallery({ images }: { images: readonly PropertyGalleryImage[] }) {
  const items = images.slice(0, SPANS.length);
  const [index, setIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid auto-rows-[140px] grid-cols-1 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {items.map((image, idx) => (
          <button
            key={image.src}
            type="button"
            className={`group relative h-full min-h-0 w-full overflow-hidden rounded-xl ${SPANS[idx]}`}
            onClick={() => setIndex(idx)}
            aria-label={`View larger photo: ${image.alt}`}
          >
            <HcbImage
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 66vw, 540px"
              quality={75}
              className="object-cover"
              loading="lazy"
            />
            <span className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="line-clamp-2 text-left text-xs font-medium text-white sm:text-sm">{image.alt}</span>
            </span>
          </button>
        ))}
      </div>
      <GalleryLightbox
        images={items}
        index={index}
        onClose={() => setIndex(null)}
        onChangeIndex={setIndex}
      />
    </>
  );
}
