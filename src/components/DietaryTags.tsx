import { GrainsSlashIcon } from "@phosphor-icons/react/dist/ssr/GrainsSlash";
import { LeafIcon } from "@phosphor-icons/react/dist/ssr/Leaf";
import { PepperIcon } from "@phosphor-icons/react/dist/ssr/Pepper";
import { PlantIcon } from "@phosphor-icons/react/dist/ssr/Plant";
import type { DietaryTag } from "@/content/types";

export const dietaryTagInfo: Record<
  DietaryTag,
  { label: string; Icon: typeof LeafIcon }
> = {
  v: { label: "Vegetarian", Icon: LeafIcon },
  vg: { label: "Vegan", Icon: PlantIcon },
  gf: { label: "Gluten-free", Icon: GrainsSlashIcon },
  spicy: { label: "Spicy", Icon: PepperIcon },
};

/** Each tag shows an icon and its name, so meaning never relies on color. */
export function DietaryTags({ tags }: { tags?: DietaryTag[] }) {
  if (!tags || tags.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Dietary information">
      {tags.map((tag) => {
        const { label, Icon } = dietaryTagInfo[tag];
        return (
          <li
            key={tag}
            className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-0.5 text-sm text-muted-foreground"
          >
            <Icon aria-hidden="true" size={14} weight="bold" />
            {label}
          </li>
        );
      })}
    </ul>
  );
}
