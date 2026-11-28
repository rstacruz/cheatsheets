# ADR 003 — Workers hosting with the Astro Cloudflare adapter

- **Status:** Accepted — 2026-11-29 (Revision 4: hybrid Worker + assets)

## Context

`master` is a fully static Astro site: `pnpm build` writes `dist/` with `404.html`, `_redirects`, `_headers`, hashed `/_astro/*` assets and no server code. Pages auto-detected the custom 404 and supplied 3-hour HTML caching through a zone rule.

On-demand rendering is planned for `/search` (see the other ADR 003 on `rico/astro-on-demand-search`). Keeping that output on Pages requires flattening it into `dist/_worker.js` with `scripts/prepare-pages.mjs`, which that ADR calls a bridge to remove. Workers consumes adapter output directly, so hosting and the adapter should land before the route flip.

## Decision

1. **The config is prepared for the adapter entrypoint and assets.** `wrangler.jsonc` sets `main` to `@astrojs/cloudflare/entrypoints/server`, `assets.directory` to `./dist/client/` and `assets.binding` to `ASSETS`. The documented package entrypoint is used because `./dist/server/entry.mjs` does not exist when Wrangler validates the config at the start of `pnpm build`. There is no `run_worker_first`.
2. **Every route stays prerendered.** `astro.config.mjs` adds only `platformProxy: { enabled: true }`, `imageService: 'passthrough'` and `prerenderEnvironment: 'node'`. There is no `output: "server"` and no `prerender = false`; Astro 7 removed `output: "hybrid"`. With all routes prerendered, Astro emits `dist/client/` and leaves `dist/server/` empty.

   Because the build output is fully static, the adapter's generated `dist/client/wrangler.json` is assets-only: it drops root `main` and `assets.binding`. Those fields take effect only when #2537 creates a server-rendered route. This PR therefore deploys assets-only but commits the config and adapter needed for the flip.
3. **File-based routing rules survive the move.** `public/_redirects` and `public/_headers` stay in the asset directory. A broad 3-hour `Cache-Control` rule is detached and re-set for immutable `/_astro/*` assets.
4. **Workers Builds replaces Pages Git integration.** Builds run on `master` with `pnpm build`, `npx wrangler deploy` and `npx wrangler preview`. The config, adapter and Wrangler v4 devDependency are committed before connecting so autoconfiguration cannot add different routing.
5. **The hostname moves in the dashboard, after preview parity.** The account owner verifies the Preview URL, removes `devhints.io` from Pages, adds it to the Worker, soaks for 24–48 hours, then deletes Pages. Rollback reverses the domain binding; no irreversible change is made by the code PR.
6. **The renderer flip stays separate.** PR 2 only sets `/search` to `prerender = false`, making the generated server entry real. This PR changes no route, sheet or test workflow.

## Consequences

- Static pages keep their URLs, custom 404 and cache TTLs; 301s and 404s keep the 3-hour TTL but gain `public` and `must-revalidate`.
- Wrangler and the adapter are dev-only dependencies; no client bundle changes.
- The generated deploy config is assets-only today: it drops root `main` and `ASSETS` and auto-provisions a `SESSION` KV binding that no route uses. #2537's server route activates the committed entrypoint and binding.
- Two projects own the hostname during the cutover, so deletion order matters.
- Each Worker version has its own asset manifest; hashed assets can briefly 404 during rollout. Accepted for this static site.

## Alternatives

- **`main: "./dist/server/entry.mjs"`** — `pnpm build` fails before emitting output: the Cloudflare Vite plugin checks that the file exists while resolving config.
- **`output: "server"` with all routes prerendered** — forces on-demand defaults and needs a `prerender = true` change on every route; removed `output: "hybrid"` makes this the only server-output switch.
- **Bootstrap an empty `dist/server/entry.mjs`** — satisfies the literal path but adds the scaffolding this PR explicitly avoids.
- **Assets-only Worker** — drops the adapter preparation that PR 2 needs.
- **Delete Pages before cutover** — removes the only one-command rollback.

## History

- 2026-11-29 — decision recorded. Exact dashboard steps and rollback live in `/home/rsc/.artefacts/pr2541-migration-notes-20261129.md`.
- 2026-11-29 — Revision 4 replaced the assets-only config with the adapter entrypoint; numbering still clashes with the SSR ADR on `rico/astro-on-demand-search`.
