import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { MapPinIcon } from "@phosphor-icons/react/dist/ssr/MapPin";
import { PhoneIcon } from "@phosphor-icons/react/dist/ssr/Phone";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { DemoNoticeButton } from "@/components/DemoNotice";
import { DishCard } from "@/components/DishCard";
import { GalleryGrid } from "@/components/GalleryGrid";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ReviewList } from "@/components/ReviewList";
import { Section, SectionHeading } from "@/components/Section";
import { restaurant } from "@/content/restaurant";
import { buttonClasses } from "@/lib/button";
import { summarizeHours } from "@/lib/format";
import { restaurantJsonLd } from "@/lib/schema";
import { fullAddress } from "@/lib/site";

const featuredDishes = restaurant.menu
  .flatMap((section) => section.items)
  .filter((item) => item.featured && item.photo)
  .slice(0, 3);

const hoursSummary = summarizeHours(restaurant.hours);

export default function HomePage() {
  return (
    <>
      <JsonLd data={restaurantJsonLd()} />

      <PageHero
        size="large"
        preload
        eyebrow={restaurant.tagline}
        title={restaurant.name}
        lead={restaurant.description}
        photo={restaurant.photos.hero}
      >
        <ButtonLink href="/menu" variant="accent">
          View the menu
          <ArrowRightIcon
            aria-hidden="true"
            size={20}
            weight="bold"
            className="transition-transform duration-200 motion-safe:group-hover:translate-x-1"
          />
        </ButtonLink>
        <DemoNoticeButton className={buttonClasses("outline-light")}>
          <PhoneIcon aria-hidden="true" size={20} />
          Call us
        </DemoNoticeButton>
      </PageHero>

      <Section labelledBy="intro-heading">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <SectionHeading
              id="intro-heading"
              eyebrow="Welcome"
              title={restaurant.intro.heading}
              lead={restaurant.intro.body}
            />
            <Link
              href="/about"
              className="group mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-accent"
            >
              <span className="link-underline">Read our story</span>
              <ArrowRightIcon
                aria-hidden="true"
                size={18}
                weight="bold"
                className="transition-transform duration-200 motion-safe:group-hover:translate-x-1"
              />
            </Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src={restaurant.photos.intro.src}
              alt={restaurant.photos.intro.alt}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 motion-safe:hover:scale-[1.03]"
            />
          </div>
        </div>
      </Section>

      <Section labelledBy="dishes-heading" tone="muted">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            id="dishes-heading"
            eyebrow="From the kitchen"
            title="What we're cooking now"
            lead="A few favorites from this season's menu."
          />
          <ButtonLink href="/menu" variant="outline">
            See the full menu
          </ButtonLink>
        </div>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredDishes.map((item) => (
            <li key={item.name}>
              <DishCard item={item} />
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="reviews-heading" tone="primary">
        <SectionHeading
          id="reviews-heading"
          eyebrow="Kind words"
          title="What our neighbors say"
          onDark
        />
        <div className="mt-12">
          <ReviewList reviews={restaurant.reviews} />
        </div>
      </Section>

      <Section labelledBy="gallery-heading">
        <SectionHeading
          id="gallery-heading"
          eyebrow="Inside"
          title="Come as you are"
          lead={restaurant.galleryIntro}
        />
        <div className="mt-12">
          <GalleryGrid photos={restaurant.photos.gallery} />
        </div>
      </Section>

      <Section labelledBy="visit-heading" tone="muted">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <SectionHeading
              id="visit-heading"
              eyebrow="Visit"
              title={`Find us at ${restaurant.address.street}`}
              lead={restaurant.hoursNote}
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <DemoNoticeButton className={buttonClasses("primary")}>
                <MapPinIcon aria-hidden="true" size={20} />
                Get directions
              </DemoNoticeButton>
              <ButtonLink href="/visit" variant="outline">
                Parking &amp; details
              </ButtonLink>
            </div>
          </div>
          <div className="rounded-2xl bg-card p-7">
            <h3 className="font-display text-2xl">Hours</h3>
            <dl className="mt-4 divide-y divide-border">
              {hoursSummary.map((row) => (
                <div key={row.days} className="flex justify-between gap-6 py-3">
                  <dt className="font-semibold">{row.days}</dt>
                  <dd className="text-right text-muted-foreground">
                    {row.hours}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 border-t border-border pt-4">
              <span className="font-semibold">{fullAddress}</span>
              <br />
              <DemoNoticeButton className="text-accent">
                <span className="link-underline">{restaurant.phone}</span>
              </DemoNoticeButton>
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
