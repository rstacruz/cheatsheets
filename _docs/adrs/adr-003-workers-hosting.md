# ADR 003 — Workers hosting before on-demand rendering

- **Status:** Accepted — 2026-11-29

## Context

Hosting owns the apex domain, CDN caching and deploy integration. Those are harder to change than a renderer. The site is fully prerendered today, and Pages' automatic 404 and cache behaviour has to become explicit on Workers. On-demand rendering is planned: doing it while still on Pages needs a Pages-specific flattening step that a later hosting move would throw away.

## Decision

Move hosting to Workers first, with the Astro adapter present but every route still prerendered. Keep the domain cutover in the dashboard, after preview parity, and keep the old project until the soak ends.

## Rationale

- The expensive part, meaning the domain, cache rules and build integration, is settled once; a renderer change can follow without a second migration.
- An assets-first Worker can serve today's output and run adapter-generated code when a route later needs it.
- The adapter's own entrypoint is used rather than a generated path, because the build validates that entry before it exists.
- Explicit 404 and cache settings replace Pages' implicit detection. The tradeoff is broader cache directives on redirects and 404s.
- Keeping every route prerendered makes this change observable only as a hosting change.
- Reversing the domain binding is cheap while both projects exist; deleting the old project is not.

## Alternatives

- **Wait for the renderer change** — keeps the Pages bridge alive and couples two risky changes.
- **Force a server output now** — changes routing defaults without a route that needs them.
- **Hand-write a placeholder entrypoint** — adds scaffolding that the follow-up would delete.

## History

- 2026-11-29 — decision recorded.
