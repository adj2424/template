import { restaurant } from "@/content/restaurant";
import { siteUrl } from "./site";

/** schema.org Restaurant data, so search engines can show hours, address and menu. */
export function restaurantJsonLd() {
  const { address } = restaurant;
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: restaurant.name,
    description: restaurant.description,
    url: siteUrl,
    image: `${siteUrl}${restaurant.photos.hero.src}`,
    telephone: restaurant.phoneHref,
    email: restaurant.email,
    servesCuisine: restaurant.cuisine,
    priceRange: restaurant.priceRange,
    menu: `${siteUrl}/menu`,
    acceptsReservations: false,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: address.country,
    },
    openingHoursSpecification: restaurant.hours.flatMap(({ day, periods }) =>
      periods.map((period) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${day}`,
        opens: period.opens,
        closes: period.closes,
      })),
    ),
  };
}
