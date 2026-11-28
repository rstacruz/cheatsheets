# Developer notes

## Runtimes

Requires Node.js and pnpm.

See `.node-version` for the supported Node.js version, and the `packageManager` field in `package.json` for the pnpm version.

The site is built with [Astro](https://astro.build). Markdown is rendered in-process by a [unified](https://unifiedjs.com)/[remark](https://remark.js.org) pipeline (`src/lib/markdown/index.ts`), so no other runtime is needed.

## Starting a local instance

This starts the Astro dev server. This requires recent versions of [Node.js] and [pnpm] installed.

```bash
pnpm install
pnpm dev
```

The dev server runs at <http://localhost:4321>.

[node.js]: https://nodejs.org/en/download/package-manager/
[pnpm]: https://pnpm.io/

## Commands

| Command                | Description                       |
| ---                    | ---                               |
| `pnpm dev`             | Start the dev server              |
| `pnpm build`           | Build the site to `dist/`         |
| `pnpm test`            | Unit tests (Vitest, watch mode)   |
| `pnpm test:playwright` | End-to-end tests (Playwright)     |
| `pnpm ci`              | Run all linters, tests, and build |
| `pnpm format`          | Fix lint and formatting           |
| `pnpm sheets:due`     | List due T1/T2 sheets             |

Run a single unit test with `pnpm vitest run <path>`.

Playwright picks a deterministic port (10000-19999) from the worktree path, so parallel worktrees do not collide. Override it with `PORT=<port> pnpm test:playwright`; use the same port with `pnpm dev -- --port <port>` to reuse a running server.

Site code lives in `src/`; cheatsheets are the Markdown files in the repository root.

## Deploying

Production deploys run through Workers Builds on `master`: `pnpm build`,
then `npx wrangler deploy`. Preview builds run `npx wrangler preview`.
Check config changes with `pnpm build && pnpm exec wrangler deploy --dry-run`.
Static asset rules live in `public/_headers` and `public/_redirects`;
404 and HTML routing live in `wrangler.jsonc`.

## Domain cutover

The account owner performs these dashboard steps. Keep the old project deployed
until the new host has soaked for 24–48 hours.

1. Confirm the old project's name and build settings in the dashboard; use that name for the Worker if it conforms to Worker name rules, otherwise update `name` in `wrangler.jsonc`. Create the Worker with no custom domain and `workers.dev` off.
2. In **Settings → Build**, connect `rstacruz/cheatsheets` on `master`, root `/`; set build to `pnpm build`, deploy to `npx wrangler deploy`, preview to `npx wrangler preview`; enable preview builds.
3. Verify a preview URL with `curl -sSI` on `/`, `/es2015`, `/no-such-sheet-xyz`, a `/_astro/*` asset, `/sitemap.xml`, `/search`, `/searchindex.json`, `/bash`, `/javascript`, `/snippets` and `/archive`. Status, `Location` and the custom 404 body must match the live site; `Cache-Control` must match on 200s. On 301s and 404s, Pages sends `max-age=10800` while Workers sends `public, max-age=10800, must-revalidate`: same TTL, broader directives.
4. Remove `devhints.io` from the old project's custom domains and disable its auto-deploys; then add `devhints.io` to the Worker's custom domains. Apex DNS stays as is.
5. Confirm `curl -sSI https://devhints.io/` returns the Worker response and `curl -sSI https://www.devhints.io/` still returns `301 Location: https://devhints.io/`. If that 301 was served by the old project, create a zone Redirect Rule from `www.devhints.io` to `devhints.io` and a proxied `A` record for `www` pointing to `192.0.2.0`.
6. Soak 24–48 hours, push a docs-only commit to `master`, confirm it deploys, then delete the old project.

**Rollback:** remove `devhints.io` from the Worker, re-add it to the old project, re-enable its auto-deploys and redeploy. If the hostname is rejected, do this before debugging. Never delete the old project before the soak ends.

## CSS classes

See <https://devhints.io/cheatsheet-styles> for a reference on styling.

## Icons

Glyphs come from the [Ionicons] set via `@iconify/utils`:

- **In templates** — `src/components/Icon.astro`: `<Icon name="logo-x" />` renders an inline SVG.
- **In CSS** — the generator emits `--icon-*` custom properties (`src/styles/icons.generated.css`)
  holding data URIs. Use one as a mask so `color` styles the glyph:
  `mask: var(--icon-md-arrow-forward) center / 24px 24px no-repeat`. Where the element paints
  its own background or border, use the `-white` variant as a background image instead — a mask
  clips those.

Both read from the same `@iconify-json/ion` set, but only the CSS side touches the
generated file: `pnpm dev` and `pnpm build` regenerate `src/styles/icons.generated.css`.
Add a CSS-only glyph to `USED` in `scripts/build-icons.mjs`, then run `pnpm icons`;
`pnpm ci` fails if that file is stale.

[ionicons]: https://ionicons.com

## Cheatsheet guidelines

See `_docs/writing-guidelines.md` for content and formatting guidelines,
`_docs/rules.md` for the rule slugs and examples, and `_docs/archiving.md` for
when to archive a sheet.
See `_docs/tiers.md` for what T1 and T2 mean and when a sheet needs a check.

### Verification stamps

`last_verified_at:` records the last upstream check. It is required on T1/T2
sheets and cannot precede `updated`; the due cadences are 14 days (T1) and 42
days (T2). After pulling `origin/master`, run `pnpm sheets:due --tier t1` (or
`t2`) to print a one-sentence summary, a blank line, then TSV rows with the
`slug`, `last_verified_at`, and `age` columns. `--json` prints a pure array and
`--limit N` caps the list. Open PRs labelled `sheet-refresh` are excluded by
default; `--exclude-label` overrides the label. A clean check still needs a
stamp-only PR on T1/T2. See [_docs/tiers.md](_docs/tiers.md).

## Setting up redirects

Redirects are defined in `public/_redirects`, one rule per line:

```
/es2015 /es6 301
```

When you rename or remove a sheet, add a rule from its old URL. CI fails a pull request that deletes a sheet without one (`src/lib/redirects.test.ts`).

The file is copied into the build output, so static hosts that support the `_redirects` format will pick it up.

## Site configuration

Site-wide strings and settings live in `src/config.ts`: title, analytics, Disqus, announcements.

## Forking

It's a static site: `pnpm build` outputs `dist/`, which can be hosted anywhere. For a whitelabel fork, edit `src/config.ts` (title, analytics, Disqus, announcements) and the files in `public/` (`_redirects`, `_headers`).
