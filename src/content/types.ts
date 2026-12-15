/**
 * Shape of the restaurant config: every piece of restaurant-specific content
 * the demo site shows. Components read from this and never hard-code content
 * (docs/adr/0001-config-driven-single-restaurant-demo.md).
 */

export type DietaryTag = "v" | "vg" | "gf" | "spicy";

export type Photo = {
  /** Path under /public, e.g. "/images/dish-cod.jpg". */
  src: string;
  /** Describes the photo for guests using screen readers. */
  alt: string;
  width: number;
  height: number;
};

export type MenuItem = {
  name: string;
  description: string;
  /** Price in cents, e.g. 2800 for $28. */
  price: number;
  tags?: DietaryTag[];
  /** Shown in the "From the kitchen" strip on the home page (needs `photo`). */
  featured?: boolean;
  photo?: Photo;
};

export type MenuSection = {
  /** Used for the #anchor on the menu page. Lowercase, no spaces. */
  id: string;
  title: string;
  note?: string;
  items: MenuItem[];
};

export type Weekday =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

/** Times are 24-hour "HH:MM" strings in the restaurant's local time. */
export type OpeningPeriod = { opens: string; closes: string; label?: string };

export type OpeningHours = {
  day: Weekday;
  /** Empty array means closed that day. */
  periods: OpeningPeriod[];
};

export type Review = {
  quote: string;
  author: string;
  context: string;
};

export type Person = {
  name: string;
  role: string;
  bio: string;
};

export type EventSpace = {
  name: string;
  capacity: string;
  description: string;
  photo: Photo;
};

export type EventPackage = {
  name: string;
  pricePerGuest: number;
  description: string;
  includes: string[];
};

/** Hex colors. Keep text/background pairs at 4.5:1 contrast or better. */
export type BrandColors = {
  background: string;
  foreground: string;
  card: string;
  muted: string;
  mutedForeground: string;
  border: string;
  primary: string;
  onPrimary: string;
  accent: string;
  onAccent: string;
};

export type DemoCredit = {
  /** Who designed and built the demo site. */
  name: string;
  /** Where prospects can reach them (mailto:, https:, tel:). */
  href: string;
};

export type Restaurant = {
  name: string;
  tagline: string;
  description: string;
  cuisine: string;
  priceRange: string;
  intro: { heading: string; body: string };
  story: { heading: string; paragraphs: string[] };
  people: Person[];
  address: {
    street: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
  };
  /** What to search for on Google Maps (embed + directions link). */
  mapQuery: string;
  /** Display format, e.g. "(503) 555-0142". */
  phone: string;
  /** E.164 format for tel: links, e.g. "+15035550142". */
  phoneHref: string;
  email: string;
  hours: OpeningHours[];
  hoursNote?: string;
  visitNotes: { title: string; body: string }[];
  menu: MenuSection[];
  menuNote: string;
  /** Small print at the end of the menu page (service charge, etc.). */
  menuFootnote?: string;
  reviews: Review[];
  photos: {
    hero: Photo;
    intro: Photo;
    chef: Photo;
    gallery: Photo[];
    /** Header photos for the inner pages. */
    pages: { menu: Photo; about: Photo; events: Photo; visit: Photo };
  };
  /** One line under the home page gallery heading. */
  galleryIntro: string;
  events: {
    intro: string;
    spaces: EventSpace[];
    packages: EventPackage[];
    eventTypes: string[];
    maxGuests: number;
  };
  colors: BrandColors;
  /** Bar at the bottom of the screen on every page. Remove it when the site goes live for a real client. */
  demoNotice?: string;
  demoCredit: DemoCredit;
};
