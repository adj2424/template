import { restaurant } from "@/content/restaurant";

/** Absolute origin of the deployed site, used for metadata, sitemap and JSON-LD. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export type NavItem = { href: string; label: string };

export const navItems: NavItem[] = [
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/private-events", label: "Private events" },
  { href: "/visit", label: "Visit" },
];

const { street, city, region, postalCode } = restaurant.address;

export const fullAddress = `${street}, ${city}, ${region} ${postalCode}`;

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  restaurant.mapQuery,
)}`;

export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  restaurant.mapQuery,
)}&output=embed`;
