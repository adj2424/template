import Link from "next/link";
import { restaurant } from "@/content/restaurant";
import { navItems } from "@/lib/site";
import { Container } from "./Container";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <Container className="relative flex h-18 items-center justify-between gap-4">
        <Link
          href="/"
          className="font-display text-2xl leading-none whitespace-nowrap transition-colors duration-200 hover:text-accent sm:text-[1.7rem]"
        >
          {restaurant.name}
          <span className="sr-only">, home</span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <NavLinks items={navItems} />
        </nav>

        <MobileNav items={navItems} phone={restaurant.phone} />
      </Container>
    </header>
  );
}
