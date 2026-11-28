# ADR 003 — On-demand rendering

- **Status:** Accepted — 2026-11-29

## Context

devhints has always been static-only. Query-driven pages such as `/search?q=<q>` need to render on the server so they can be crawled and redirect before page HTML. More server-side features are planned.

## Decision

Keep static output as the default. Add the Cloudflare adapter and opt individual routes into on-demand rendering with `prerender = false`. `/search` is the first such route; sheets, the homepage, and `/search-browse` stay prerendered. Pages deploys the adapter output in advanced mode via `dist/_worker.js`.

## Consequences

- Existing static pages keep their current build output and caching.
- New server features add a route instead of a second runtime.
- The build has a small Pages-specific flattening and bundling step.
