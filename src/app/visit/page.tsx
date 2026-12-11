import { EnvelopeIcon } from "@phosphor-icons/react/dist/ssr/Envelope";
import { MapPinIcon } from "@phosphor-icons/react/dist/ssr/MapPin";
import { PhoneIcon } from "@phosphor-icons/react/dist/ssr/Phone";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { HoursList } from "@/components/HoursList";
import { JsonLd } from "@/components/JsonLd";
import { MapEmbed } from "@/components/MapEmbed";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/Section";
import { restaurant } from "@/content/restaurant";
import { restaurantJsonLd } from "@/lib/schema";
import { directionsUrl, fullAddress } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit",
  description: `Hours, address, parking and directions for ${restaurant.name}, ${fullAddress}.`,
};

export default function VisitPage() {
  return (
    <>
      <JsonLd data={restaurantJsonLd()} />

      <PageHero
        eyebrow="Visit"
        title="Hours & location"
        lead={restaurant.hoursNote}
        photo={restaurant.photos.pages.visit}
      />

      <Section labelledBy="location-heading">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div className="space-y-10">
            <div>
              <h2 id="location-heading" className="font-display text-3xl">
                Find us
              </h2>
              <ul className="mt-5 space-y-4 text-lg">
                <li className="flex gap-3">
                  <MapPinIcon
                    aria-hidden="true"
                    size={24}
                    className="mt-0.5 shrink-0 text-accent"
                  />
                  <span>{fullAddress}</span>
                </li>
                <li className="flex gap-3">
                  <PhoneIcon
                    aria-hidden="true"
                    size={24}
                    className="mt-0.5 shrink-0 text-accent"
                  />
                  <a
                    href={`tel:${restaurant.phoneHref}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {restaurant.phone}
                  </a>
                </li>
                <li className="flex gap-3">
                  <EnvelopeIcon
                    aria-hidden="true"
                    size={24}
                    className="mt-0.5 shrink-0 text-accent"
                  />
                  <a
                    href={`mailto:${restaurant.email}`}
                    className="break-all underline-offset-4 hover:underline"
                  >
                    {restaurant.email}
                  </a>
                </li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href={directionsUrl} variant="accent">
                  Get directions
                </ButtonLink>
                <ButtonLink
                  href={`tel:${restaurant.phoneHref}`}
                  variant="outline"
                >
                  Call us
                </ButtonLink>
              </div>
            </div>

            <div>
              <h2 className="font-display text-3xl">Hours</h2>
              <div className="mt-3">
                <HoursList hours={restaurant.hours} />
              </div>
            </div>
          </div>

          <MapEmbed />
        </div>
      </Section>

      <Section labelledBy="good-to-know-heading" tone="muted">
        <SectionHeading
          id="good-to-know-heading"
          eyebrow="Before you come"
          title="Good to know"
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {restaurant.visitNotes.map((note) => (
            <li key={note.title} className="rounded-2xl bg-card p-7">
              <h3 className="font-display text-2xl">{note.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {note.body}
              </p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
