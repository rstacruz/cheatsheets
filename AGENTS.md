# Agent guidelines for devhints.io

## Commands

- **Dev server**: `pnpm dev`
- **Build**: `pnpm build`
- **Test**: `pnpm test` (runs Vitest in watch mode)
- **Run single test**: `pnpm vitest run <file-path>` or `pnpm vitest <file-path>` (watch mode)
- **All tests (CI)**: `pnpm run ci` (runs all linters, tests, and build)
- **Lint**: `pnpm lint:check` (oxlint; `.astro` templates are not covered)
- **CSS lint**: `pnpm lint:css:check` reports violations (part of `pnpm run ci`); `pnpm lint:css` fixes what it can
- **Format**: `pnpm fmt:check` reports differences, `pnpm format` fixes them (oxfmt + `oxlint --fix`)

## Code style

- **Package manager**: pnpm (v12)
- **Framework**: Astro with TypeScript (strict mode), Tailwind CSS
- **Imports**: Use `~/` alias for `src/` directory
- **Styles**: Tailwind utilities in markup; plain CSS for Markdown prose and vendor overrides
- **CSS tokens**: colours, type, radii, and `@apply` rules live in [`_docs/css-conventions.md`](_docs/css-conventions.md)
- **CSS rules**: a file that uses `@apply` starts with `@reference '/src/styles/tailwind.css';`; a touched file migrates its legacy names and raw values in the same change
- **CSS files**: component styles live in markup — see [_docs/component-styling.md](_docs/component-styling.md); Markdown prose goes in `src/styles/markdown/`, vendor overrides in `src/styles/vendor/`
- **CSS guard**: `src/styles/cssLayout.test.ts` fails when a per-component CSS directory or import returns
- **Types**: Use Zod schemas for runtime validation (see `SheetFrontmatter.ts`); TypeScript strict mode enabled
- **Naming**: camelCase for variables/functions, PascalCase for components/types
- **Error handling**: Distinguish operational (expected) vs unexpected errors; return error objects for operational errors
- **Testing**: Vitest with globals enabled; use `it.each()` for repeated test cases; prefer object constants over helper functions

## Assets

- **Images are immutable:** see [`public/assets/logos/AGENTS.md`](public/assets/logos/AGENTS.md) before changing an SVG.

## Sheet authoring

Consult @_docs/writing-guidelines.md for sheet authoring and formatting, @_docs/rules.md for rule slugs and examples, @_docs/markdown-dialect.md for the sheet syntax (attribute lists, tables, fences), @_docs/archiving.md for when to archive a sheet, and @_docs/tiers.md for review cadence. Reviewers and skills cite rule slugs from `_docs/rules.md`.

- **Frontmatter:** a family member declares `parent: /<index-sheet>`; the index page's member list is generated from those pointers, and every published snippet must declare one.

Verify example outputs against the runtime: run the snippet, capture its real output, and paste it verbatim; watch for NBSP and other invisible characters.

Sheet checks live in `src/lib/sheetValidation/`. Run them with `pnpm vitest run src/lib/sheetValidation`; check names follow their rule slugs.
