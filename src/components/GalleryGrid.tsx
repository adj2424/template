import Image from "next/image";
import type { Photo } from "@/content/types";

/**
 * Photo grid with fixed aspect-ratio cells, so nothing shifts while images
 * load. Images are lazy-loaded (the next/image default).
 */
export function GalleryGrid({ photos }: { photos: Photo[] }) {
  // On two-column phones, stretch the last photo if it would sit alone.
  const lastSpansOnMobile = (photos.length - 1) % 2 === 1;

  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
      {photos.map((photo, index) => (
        <li
          key={photo.src}
          className={`relative overflow-hidden rounded-xl bg-muted ${
            index === 0
              ? "col-span-2 aspect-[4/3] md:row-span-2 md:aspect-auto"
              : index === photos.length - 1 && lastSpansOnMobile
                ? "col-span-2 aspect-[2/1] md:col-span-1 md:aspect-[4/3]"
                : "aspect-[4/3]"
          }`}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={
              index === 0
                ? "(min-width: 768px) 66vw, 100vw"
                : "(min-width: 768px) 33vw, 50vw"
            }
            className="object-cover transition-transform duration-500 motion-safe:hover:scale-[1.03]"
          />
        </li>
      ))}
    </ul>
  );
}
