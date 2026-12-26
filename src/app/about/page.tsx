import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/Section";
import { restaurant } from "@/content/restaurant";

export const metadata: Metadata = {
  title: "About",
  description: `The story of ${restaurant.name}, the people behind it and how we cook.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={restaurant.story.heading}
        lead={restaurant.tagline}
        photo={restaurant.photos.pages.about}
      />

      <Section labelledBy="story-heading">
        <div className="grid gap-12 md:grid-cols-[1fr_20rem] md:gap-16 lg:grid-cols-[1fr_24rem]">
          <div>
            <h2 id="story-heading" className="sr-only">
              How we got here
            </h2>
            <div className="max-w-prose space-y-6 text-lg leading-relaxed">
              {restaurant.story.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl md:self-start">
            <Image
              src={restaurant.photos.chef.src}
              alt={restaurant.photos.chef.alt}
              fill
              sizes="(min-width: 1024px) 24rem, (min-width: 768px) 20rem, 100vw"
              className="object-cover transition-transform duration-500 motion-safe:hover:scale-[1.03]"
            />
          </div>
        </div>
      </Section>

      <Section labelledBy="people-heading" tone="muted">
        <SectionHeading
          id="people-heading"
          eyebrow="The team"
          title="The people behind it"
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {restaurant.people.map((person) => (
            <li key={person.name} className="rounded-2xl bg-card p-8">
              <h3 className="font-display text-2xl">{person.name}</h3>
              <p className="mt-1 font-semibold text-accent">{person.role}</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                {person.bio}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="about-gallery-heading">
        <SectionHeading
          id="about-gallery-heading"
          eyebrow="Gallery"
          title="A look around"
          lead={restaurant.galleryIntro}
        />
        <div className="mt-12">
          <GalleryGrid photos={restaurant.photos.gallery} />
        </div>
        <div className="mt-12 flex flex-wrap gap-3">
          <ButtonLink href="/menu" variant="accent">
            View the menu
          </ButtonLink>
          <ButtonLink href="/visit" variant="outline">
            Plan your visit
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
