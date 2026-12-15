import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { dietaryTagInfo } from "@/components/DietaryTags";
import { MenuSectionList } from "@/components/MenuSectionList";
import { PageHero } from "@/components/PageHero";
import { restaurant } from "@/content/restaurant";
import type { DietaryTag } from "@/content/types";

export const metadata: Metadata = {
  title: "Menu",
  description: `The seasonal ${restaurant.cuisine} menu at ${restaurant.name}: snacks, small plates, mains, desserts and cocktails.`,
};

const legendOrder: DietaryTag[] = ["v", "vg", "gf", "spicy"];

export default function MenuPage() {
  return (
    <>
      <PageHero
        eyebrow="Menu"
        title="This season's menu"
        lead={restaurant.menuNote}
        photo={restaurant.photos.pages.menu}
      />

      <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[14rem_1fr] lg:gap-16">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <nav aria-label="Menu sections">
            <h2 className="text-sm font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              Jump to
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {restaurant.menu.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="flex min-h-11 items-center rounded-full border border-border bg-card px-4 font-semibold transition-colors duration-200 max-lg:hover:border-primary lg:-mx-4 lg:border-transparent lg:bg-transparent lg:hover:bg-muted"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-8 hidden rounded-2xl bg-muted p-5 lg:block">
            <h2 className="font-semibold">Dietary key</h2>
            <ul className="mt-3 space-y-2 text-muted-foreground">
              {legendOrder.map((tag) => {
                const { label, Icon } = dietaryTagInfo[tag];
                return (
                  <li key={tag} className="flex items-center gap-2">
                    <Icon aria-hidden="true" size={18} weight="bold" />
                    {label}
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        <div className="space-y-16">
          {restaurant.menu.map((section) => (
            <MenuSectionList key={section.id} section={section} />
          ))}
          {restaurant.menuFootnote ? (
            <p className="rounded-2xl bg-muted p-6 text-muted-foreground">
              {restaurant.menuFootnote}
            </p>
          ) : null}
        </div>
      </Container>
    </>
  );
}
