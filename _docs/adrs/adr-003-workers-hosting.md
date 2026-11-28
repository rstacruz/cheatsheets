# ADR 003 — Workers static-assets hosting

- **Status:** Accepted — 2026-11-29

## Context

`master` is a fully static Astro site: `pnpm build` writes `dist/` with `404.html`, `_redirects`, `_headers`, hashed `/_astro/*` assets and no server code. Pages auto-detected the custom 404 and supplied 3-hour HTML caching through a zone rule.

On-demand rendering is planned for `/search` (see the other ADR 003 on `rico/astro-on-demand-search`). Keeping that adapter output on Pages requires flattening it into `dist/_worker.js` with `scripts/prepare-pages.mjs`, which that ADR calls a bridge to remove after migration. Workers consumes adapter output directly, so hosting should move before the renderer changes.

## Decision

1. **An assets-only Worker hosts `master`.** `wrangler.jsonc` sets `assets.directory` to `./dist/`, `not_found_handling: "404-page"` and `html_handling: "auto-trailing-slash"`. There is no `main`, assets binding or `run_worker_first`; a placeholder Worker script would have no behaviour.
2. **File-based routing rules survive the move.** `public/_redirects` and `public/_headers` stay in the asset directory. A broad 3-hour `Cache-Control` rule is detached and re-set for immutable `/_astro/*` assets.
3. **Workers Builds replaces Pages Git integration.** Builds run on `master` with `pnpm build`, `npx wrangler deploy` and `npx wrangler preview`. The config and Wrangler v4 devDependency are committed before connecting so autoconfiguration cannot add an adapter.
4. **The hostname moves in the dashboard, after preview parity.** The account owner verifies the Preview URL, removes `devhints.io` from Pages, adds it to the Worker, soaks for 24–48 hours, then deletes Pages. Rollback reverses the domain binding; no irreversible change is made by the code PR.
5. **Renderer work stays separate.** The SSR follow-up adds the adapter-generated `main` and `assets.binding`, deletes `prepare-pages.mjs` and updates its own ADR. This PR changes no route, sheet or test workflow.

## Consequences

- Static pages keep their URLs, custom 404 and cache TTLs; 301s and 404s gain `public` and `must-revalidate` directives while keeping the 3-hour TTL.
- Wrangler becomes a dev-only dependency; no client bundle changes.
- Two projects own the hostname during the cutover, so deletion order matters.
- Each Worker version has its own asset manifest; hashed assets can briefly 404 during rollout. Accepted for this static site.
- The SSR follow-up is a normal renderer PR on Workers, not a second hosting migration.

## Alternatives

- **Wait for the SSR rewrite** — keeps the Pages flattening bridge alive and couples hosting to a renderer change.
- **Add a no-op Worker script** — a stub with no behaviour; the SSR PR would replace it immediately.
- **GitHub Actions deploy** — needs a new API token secret and custom preview handling.
- **Delete Pages before cutover** — removes the only one-command rollback.

## History

- 2026-11-29 — decision recorded. Exact dashboard steps and rollback live in `/home/rsc/.artefacts/pr2541-migration-notes-20261129.md`.
- 2026-11-29 — numbering clashes with the SSR ADR on `rico/astro-on-demand-search`; both decisions are recorded as ADR 003 until their PRs are reconciled.
