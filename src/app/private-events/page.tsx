import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { UsersIcon } from "@phosphor-icons/react/dist/ssr/Users";
import type { Metadata } from "next";
import Image from "next/image";
import { DemoNoticeButton } from "@/components/DemoNotice";
import { EventInquiryForm } from "@/components/EventInquiryForm";
import { PageHero } from "@/components/PageHero";
import { Section, SectionHeading } from "@/components/Section";
import { restaurant } from "@/content/restaurant";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = {
  title: "Private events",
  description: `Host a private dinner, party or work event at ${restaurant.name}. Spaces for up to ${restaurant.events.maxGuests} guests.`,
};

const { events } = restaurant;

export default function PrivateEventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Private events"
        title="Gather with us"
        lead={events.intro}
        photo={restaurant.photos.pages.events}
      />

      <Section labelledBy="spaces-heading">
        <SectionHeading
          id="spaces-heading"
          eyebrow="Our spaces"
          title="Rooms for every occasion"
        />
        <ul className="mt-12 grid gap-8 md:grid-cols-2">
          {events.spaces.map((space) => (
            <li
              key={space.name}
              className="overflow-hidden rounded-2xl border border-border bg-card"
            >
              <div className="relative aspect-[3/2]">
                <Image
                  src={space.photo.src}
                  alt={space.photo.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-7">
                <h3 className="font-display text-2xl">{space.name}</h3>
                <p className="mt-2 flex items-center gap-2 font-semibold text-accent">
                  <UsersIcon aria-hidden="true" size={20} />
                  {space.capacity}
                </p>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {space.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="packages-heading" tone="muted">
        <SectionHeading
          id="packages-heading"
          eyebrow="Packages"
          title="A starting point"
          lead="Every event is a little different. These are our most popular options, and we're happy to adjust them."
        />
        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {events.packages.map((pkg) => (
            <li
              key={pkg.name}
              className="flex flex-col rounded-2xl bg-card p-7"
            >
              <h3 className="font-display text-2xl">{pkg.name}</h3>
              <p className="mt-2">
                <span className="text-3xl font-semibold tabular-nums">
                  {formatPrice(pkg.pricePerGuest)}
                </span>{" "}
                <span className="text-muted-foreground">per guest</span>
              </p>
              <p className="mt-3 text-muted-foreground">{pkg.description}</p>
              <ul className="mt-5 space-y-2 border-t border-border pt-5">
                {pkg.includes.map((line) => (
                  <li key={line} className="flex gap-2">
                    <CheckIcon
                      aria-hidden="true"
                      size={20}
                      weight="bold"
                      className="mt-0.5 shrink-0 text-primary"
                    />
                    {line}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="inquiry-heading" id="inquiry">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <SectionHeading
              id="inquiry-heading"
              eyebrow="Plan your event"
              title="Send us an inquiry"
              lead="Tell us about your event and we'll get back to you within one business day with availability and ideas."
            />
            <p className="mt-6 text-muted-foreground">
              Prefer to talk it through? Call{" "}
              <DemoNoticeButton className="font-semibold text-accent">
                <span className="link-underline">{restaurant.phone}</span>
              </DemoNoticeButton>
              .
            </p>
          </div>
          <EventInquiryForm
            eventTypes={events.eventTypes}
            maxGuests={events.maxGuests}
          />
        </div>
      </Section>
    </>
  );
}
