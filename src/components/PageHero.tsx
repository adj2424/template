import Image from "next/image";
import type { ReactNode } from "react";
import type { Photo } from "@/content/types";
import { Container } from "./Container";

/**
 * Photo header for every page. The home page uses size="large" and preload,
 * since its photo is the page's largest contentful paint.
 */
export function PageHero({
  title,
  eyebrow,
  lead,
  photo,
  size = "compact",
  preload = false,
  children,
}: {
  title: string;
  eyebrow?: string;
  lead?: string;
  photo: Photo;
  size?: "large" | "compact";
  preload?: boolean;
  children?: ReactNode;
}) {
  return (
    <div
      className={`relative isolate flex items-end overflow-hidden bg-foreground text-white ${
        size === "large"
          ? "min-h-[min(85dvh,52rem)]"
          : "min-h-[22rem] sm:min-h-[26rem]"
      }`}
    >
      <Image
        src={photo.src}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover"
        preload={preload}
        fetchPriority={preload ? "high" : undefined}
      />
      {/* Darkens the photo so white text stays readable at 4.5:1 or better. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/55 to-black/30"
      />
      <Container className="pt-32 pb-14 sm:pb-20">
        <div className="max-w-2xl">
          {eyebrow ? (
            <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-white/90 uppercase">
              {eyebrow}
            </p>
          ) : null}
          <h1
            className={`font-display leading-[1.05] ${
              size === "large"
                ? "text-5xl sm:text-6xl lg:text-7xl"
                : "text-4xl sm:text-5xl"
            }`}
          >
            {title}
          </h1>
          {lead ? (
            <p className="mt-5 text-lg leading-relaxed text-white/90 sm:text-xl">
              {lead}
            </p>
          ) : null}
          {children ? (
            <div className="mt-8 flex flex-wrap gap-3">{children}</div>
          ) : null}
        </div>
      </Container>
    </div>
  );
}
