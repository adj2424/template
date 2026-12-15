# Hearth & Elm: restaurant demo site

A sample website for a fictional neighborhood restaurant, built to show restaurant owners what their own site could look like. It's a static Next.js site with five pages (Home, Menu, About, Private Events, Visit) and is designed to be **re-skinned for a prospect in about an hour**.

Built with Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS 4, `next/font` and `next/image`.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

Other scripts: `npm run build` (production build; every page should show as static `○`), `npm start` (serve the build), `npm run lint`.

## Re-skin the site for a prospect

All restaurant content lives in one file, the **restaurant config**: [`src/content/restaurant.ts`](src/content/restaurant.ts). No component hard-codes restaurant content ([ADR 0001](docs/adr/0001-config-driven-single-restaurant-demo.md)).

1. **Name, story and copy.** Edit `name`, `tagline`, `description`, `intro`, `story`, `people` and `galleryIntro`.
2. **Contact details.** Edit `address`, `mapQuery` (what Google Maps should search for), `phone`, `phoneHref` (E.164, e.g. `+15035550142`) and `email`.
3. **Hours.** Edit `hours`; leave `periods` empty for days they're closed.
4. **Menu.** Edit `menu`. Prices are in cents. Mark up to three dishes with a photo as `featured: true` to show them on the home page.
5. **Photos.** Replace the files in `public/images/` and update the `photos` entries (path, alt text, width, height). Update [`CREDITS.md`](CREDITS.md).
6. **Colors.** Edit `colors`. Keep every text/background pair at a contrast ratio of at least 4.5:1 (check with any WCAG contrast checker).
7. **Private events.** Edit `events` (spaces, packages, event types, max guests).
8. **Your credit.** Set `demoCredit` to your name or studio and a contact link. It appears in the footer of every page.
9. **Demo notice.** Edit `demoNotice`, the bar at the bottom of the screen on every page, or remove it when the site goes live for a real client.

The fonts (Playfair Display and Karla) are set in [`src/app/layout.tsx`](src/app/layout.tsx) if a prospect's brand needs different ones.

## What the demo does and doesn't do

- **Event inquiry form** (Private Events page) validates on the server and shows a confirmation, but **sends nothing**. To deliver inquiries for a real client, send the validated data by email (e.g. with Resend) where marked in [`src/app/private-events/actions.ts`](src/app/private-events/actions.ts), and add rate limiting.
- **No reservations or online ordering**, on purpose ([ADR 0002](docs/adr/0002-no-reservations-ordering-or-form-delivery.md)). Both are add-ons to offer a client: an OpenTable/Resy widget, or a link to their Toast/Square/DoorDash page.
- **Search engines:** each page has its own title and description, plus a sitemap, robots.txt and `Restaurant` structured data (hours, address, phone, cuisine).

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import it at https://vercel.com/new (free Hobby plan). No environment variables are needed.
3. Optional: set `NEXT_PUBLIC_SITE_URL` to the site's final URL (e.g. a custom domain), so sitemap and social-share links use it. Without it, Vercel's production URL is used.

## Project docs

- [`GLOSSARY.md`](GLOSSARY.md): the terms used in this project.
- [`docs/adr/`](docs/adr/): decisions and why they were made.
- [`CREDITS.md`](CREDITS.md): photo credits (Unsplash).
