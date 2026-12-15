import { restaurant } from "@/content/restaurant";
import { Container } from "./Container";

/**
 * Bar pinned to the bottom of the screen saying this is a demo. Hidden when the
 * config has no demoNotice. It isn't at the top because extra height above the
 * page content stops Next.js from resetting small scroll offsets on navigation.
 */
export function DemoNotice() {
  if (!restaurant.demoNotice) return null;
  return (
    <aside
      aria-label="Demo notice"
      className="sticky bottom-0 z-30 bg-accent text-on-accent"
    >
      <Container className="py-2 text-center text-sm font-semibold">
        <p>{restaurant.demoNotice}</p>
      </Container>
    </aside>
  );
}
