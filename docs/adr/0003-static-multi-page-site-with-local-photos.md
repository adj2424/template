# 0003: Static multi-page Next.js site with locally stored photos

Status: accepted (2026-12-11)

## Context

The demo site is shown live during pitches, often on a phone, and shared as a link. It has to load fast, rank as a real local-restaurant site would, and never break mid-pitch.

## Decision

- Next.js (App Router) + Tailwind CSS v4 at the repo root, npm, deployed to Vercel.
- Five statically generated pages: Home, Menu, About, Private Events, Visit; plus shared header, footer and 404.
- Photos are Unsplash images stored in `public/images/` and served through `next/image`; sources listed in `CREDITS.md`.
- Map is a keyless Google Maps embed, lazy-loaded.
- Light mode only; brand colors come from the restaurant config.

## Consequences

- No runtime data fetching; every page can be prerendered.
- Swapping photos for a prospect means replacing files and config entries, not changing components.
- Each page has its own URL and metadata, which is part of the pitch (local search).
