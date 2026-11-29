# ADR 004 — On-demand rendering for one-hit search

- **Status:** Accepted — 2026-11-29

## Context

The search shortcut lands on `/search?q=…`. A query matching one sheet should reach that sheet before the browse page and index are downloaded. Workers hosting is already in place.

## Decision

- Render `/search` at request time and redirect a single hit with `private, no-store`.
- Serve the prerendered browse page at a separate URL for every other query, keeping its client-side ranking UI.
- Leave every other route prerendered.
- Share one one-hit rule between the server and the browser.

## Consequences

- One routing mechanism covers local development and deployment.
- Empty, multi-hit, over-length and index-failure queries fall back to the browse page.
- No hosting-specific build output is required.

## History

- 2026-11-29 — decision recorded.
