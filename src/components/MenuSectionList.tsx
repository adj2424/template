import type { MenuSection } from "@/content/types";
import { formatPrice } from "@/lib/format";
import { DietaryTags } from "./DietaryTags";

/** One section of the full menu, laid out as name, price and description rows. */
export function MenuSectionList({ section }: { section: MenuSection }) {
  const headingId = `${section.id}-heading`;
  return (
    <section
      id={section.id}
      aria-labelledby={headingId}
      className="scroll-mt-28"
    >
      <div className="border-b-2 border-primary pb-3">
        <h2 id={headingId} className="font-display text-3xl">
          {section.title}
        </h2>
        {section.note ? (
          <p className="mt-2 text-muted-foreground">{section.note}</p>
        ) : null}
      </div>
      <ul className="divide-y divide-border">
        {section.items.map((item) => (
          <li key={item.name} className="grid gap-2 py-5">
            <div className="flex items-baseline gap-3">
              <h3 className="text-lg font-semibold">{item.name}</h3>
              <span
                aria-hidden="true"
                className="min-w-6 flex-1 translate-y-[-0.3em] border-b border-dotted border-border"
              />
              <p className="font-semibold tabular-nums">
                {formatPrice(item.price)}
              </p>
            </div>
            <p className="leading-relaxed text-muted-foreground">
              {item.description}
            </p>
            <DietaryTags tags={item.tags} />
          </li>
        ))}
      </ul>
    </section>
  );
}
