# Logo assets

Images here are immutable once published. The site serves `/assets/*` with
browser and edge caching, so editing an existing SVG leaves some visitors with
the old artwork.

- Add a new file with a version suffix (`codex-v2.svg`) when artwork changes.
- Point every sheet's `logo.src` at the new file.
- Keep the old file: pages already in cache still reference it.
- Use lowercase, hyphenated names; see [_docs/icons.md](../../../_docs/icons.md)
  for sourcing and validation.
