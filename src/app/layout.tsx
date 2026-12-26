import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { Karla, Playfair_Display } from "next/font/google";
import { DemoNoticeProvider } from "@/components/DemoNotice";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { restaurant } from "@/content/restaurant";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const karla = Karla({
  subsets: ["latin"],
  variable: "--font-karla",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const { colors } = restaurant;

/** Brand colors from the restaurant config, consumed by the tokens in globals.css. */
const brandColorVars = {
  "--brand-background": colors.background,
  "--brand-foreground": colors.foreground,
  "--brand-card": colors.card,
  "--brand-muted": colors.muted,
  "--brand-muted-foreground": colors.mutedForeground,
  "--brand-border": colors.border,
  "--brand-primary": colors.primary,
  "--brand-on-primary": colors.onPrimary,
  "--brand-accent": colors.accent,
  "--brand-on-accent": colors.onAccent,
} as CSSProperties;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${restaurant.name} | ${restaurant.tagline}`,
    template: `%s | ${restaurant.name}`,
  },
  description: restaurant.description,
  openGraph: {
    type: "website",
    siteName: restaurant.name,
    title: restaurant.name,
    description: restaurant.description,
    images: [
      {
        url: restaurant.photos.hero.src,
        width: restaurant.photos.hero.width,
        height: restaurant.photos.hero.height,
        alt: restaurant.photos.hero.alt,
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: colors.primary,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${karla.variable} ${playfair.variable}`}
      style={brandColorVars}
    >
      <body className="flex min-h-dvh flex-col bg-background font-sans text-foreground">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-primary px-5 py-3 font-semibold text-on-primary focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to main content
        </a>
        <DemoNoticeProvider
          restaurantName={restaurant.name}
          credit={restaurant.demoCredit}
        >
          <SiteHeader />
          <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          <SiteFooter />
        </DemoNoticeProvider>
      </body>
    </html>
  );
}
