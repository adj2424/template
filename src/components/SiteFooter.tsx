import Link from "next/link";
import { restaurant } from "@/content/restaurant";
import { summarizeHours } from "@/lib/format";
import { fullAddress, navItems } from "@/lib/site";
import { Container } from "./Container";
import { DemoNoticeButton } from "./DemoNotice";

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
            <DemoNoticeButton className="block text-left underline-offset-4 hover:underline">
              {fullAddress}
            </DemoNoticeButton>
            <DemoNoticeButton className="block text-left underline-offset-4 hover:underline">
              {restaurant.phone}
            </DemoNoticeButton>
            <DemoNoticeButton className="block text-left break-all underline-offset-4 hover:underline">
              {restaurant.email}
            </DemoNoticeButton>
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
        <Container className="py-6">
          <p className="flex flex-wrap items-baseline justify-center gap-x-2 text-center text-on-primary/85">
            Designed and developed by{" "}
            <a
              href={restaurant.demoCredit.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-lg text-on-primary underline-offset-4 hover:underline"
            >
              {restaurant.demoCredit.name}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </Container>
      </div>
    </footer>
  );
}
