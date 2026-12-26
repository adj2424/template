import Image from "next/image";
import type { MenuItem } from "@/content/types";
import { formatPrice } from "@/lib/format";
import { DietaryTags } from "./DietaryTags";

/** A featured dish with its photo, for the home page. */
export function DishCard({ item }: { item: MenuItem }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card">
      {item.photo ? (
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={item.photo.src}
            alt={item.photo.alt}
            fill
            sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-xl leading-snug">{item.name}</h3>
          <p className="shrink-0 font-semibold tabular-nums">
            {formatPrice(item.price)}
          </p>
        </div>
        <p className="leading-relaxed text-muted-foreground">
          {item.description}
        </p>
        <div className="mt-auto pt-1">
          <DietaryTags tags={item.tags} />
        </div>
      </div>
    </article>
  );
}
