# ADR 004 — On-demand rendering for one-hit search

- **Status:** Accepted — 2026-11-29

## Context

A search shortcut sends queries to the site's `/search` URL. A query matching a single sheet should reach that sheet without first downloading the browse page and the search index. Workers hosting is settled by ADR 003, so request-time routing can be owned by the renderer rather than by a hosting-specific layer.

## Decision

Render `/search` on demand and decide one-hit redirects before returning HTML. Keep the ranked browse UI prerendered at a separate URL for every other query. All other routes stay prerendered.

## Rationale

- Deciding before HTML avoids loading the full index on the common single-result path.
- One routing mechanism behaves the same in local development and in deployment.
- Sharing a single one-hit rule between the server and the browser keeps the two paths from disagreeing.
- Hosting moved to Workers first (ADR 003), so no Pages-specific bridge is needed.

## Alternatives

- **Keep `/search` static** — every shortcut query loads the browse page and index before redirecting.
- **Keep a separate edge function** — behaviour matches, but local verification needs a second runtime and route map.
- **Flatten output for Pages** — ties the renderer to a project being retired and discards the work at cutover.

## History

- 2026-11-29 — decision recorded.
