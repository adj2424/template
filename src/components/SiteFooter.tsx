import Link from "next/link";
import { restaurant } from "@/content/restaurant";
import { summarizeHours } from "@/lib/format";
import { directionsUrl, fullAddress, navItems } from "@/lib/site";
import { Container } from "./Container";

const hoursSummary = summarizeHours(restaurant.hours);

export function SiteFooter() {
  return (
    <footer className="bg-primary text-on-primary">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl">{restaurant.name}</p>
          <p className="mt-2 text-on-primary/85">{restaurant.tagline}</p>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-[0.18em] uppercase text-on-primary/80">
            Find us
          </h2>
          <address className="mt-3 space-y-1 not-italic">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block underline-offset-4 hover:underline"
            >
              {fullAddress}
              <span className="sr-only"> (directions open in a new tab)</span>
            </a>
            <a
              href={`tel:${restaurant.phoneHref}`}
              className="block underline-offset-4 hover:underline"
            >
              {restaurant.phone}
            </a>
            <a
              href={`mailto:${restaurant.email}`}
              className="block break-all underline-offset-4 hover:underline"
            >
              {restaurant.email}
            </a>
          </address>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-[0.18em] uppercase text-on-primary/80">
            Hours
          </h2>
          <dl className="mt-3 space-y-1">
            {hoursSummary.map((row) => (
              <div key={row.days} className="flex gap-3">
                <dt className="w-16 shrink-0 font-semibold">{row.days}</dt>
                <dd className="text-on-primary/85">{row.hours}</dd>
              </div>
            ))}
          </dl>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold tracking-[0.18em] uppercase text-on-primary/80">
            Explore
          </h2>
          <ul className="mt-3 space-y-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="underline-offset-4 hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      <div className="border-t border-on-primary/20">
        <Container className="flex flex-col gap-2 py-6 text-sm text-on-primary/85 sm:flex-row sm:justify-between">
          <p>{restaurant.name} is a fictional restaurant.</p>
          <p>
            Demo site, designed &amp; built by{" "}
            <a
              href={restaurant.demoCredit.href}
              className="font-semibold text-on-primary underline underline-offset-4"
            >
              {restaurant.demoCredit.name}
            </a>
          </p>
        </Container>
      </div>
    </footer>
  );
}
