# 0001: One config-driven demo restaurant, not a theme switcher

Status: accepted (2026-12-11)

## Context

The demo site exists to sell website builds to restaurant owners. Options were one polished fictional restaurant, a theme switcher between several looks, or several separate demo sites.

## Decision

Build one polished demo site for a fictional neighborhood restaurant. All restaurant-specific content (name, menu, hours, address, photos, brand colors) lives in one typed **restaurant config**, so the site can be re-skinned for a specific prospect quickly.

## Consequences

- Components must never hard-code restaurant content; they read from the restaurant config.
- Pitching with a prospect's own name and menu becomes cheap.
- Showing stylistic range means producing additional configs, not building a switcher.
