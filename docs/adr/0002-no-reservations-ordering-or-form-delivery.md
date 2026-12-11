# 0002: No reservations, online ordering, or real form delivery in the demo

Status: accepted (2026-12-11)

## Context

Typical restaurant sites offer reservations (OpenTable/Resy), online ordering (Toast, Square, DoorDash) and contact forms that email the owner.

## Decision

The demo site has no reservation flow, no "order online" link and no cart. The only form is the **event inquiry** form; it validates on the server and shows success, but delivers nothing.

## Consequences

- Keeps the demo simple and free of third-party accounts and secrets.
- Reservations, ordering links and real email delivery (e.g. Resend) are add-ons to offer prospects later; adding them should not require restructuring pages.
- The hero's primary call to action must be something other than "Reserve a table".
