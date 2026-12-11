import { restaurant } from "@/content/restaurant";
import { mapEmbedUrl } from "@/lib/site";

/** Keyless Google Maps embed; the browser loads it only when it scrolls near. */
export function MapEmbed() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-muted">
      <iframe
        src={mapEmbedUrl}
        title={`Map showing ${restaurant.name} at ${restaurant.mapQuery}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="aspect-[4/3] w-full md:aspect-[16/10]"
      />
    </div>
  );
}
