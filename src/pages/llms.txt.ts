import { site } from '~/config'

const body = `# Devhints

> Devhints (${site.url}) is a free collection of developer cheatsheets: concise,
> copyable references for command-line tools, programming languages,
> frameworks, and APIs. Every sheet is a single page with the commands,
> flags, syntax, and configuration developers reach for most often.

## When to use this site

Use Devhints when the job is a quick lookup, not a tutorial:

- Find a command-line flag, subcommand, or configuration value.
- Check language syntax, standard-library calls, or a file format.
- Look up a framework's setup steps, routing, lifecycle, or API conventions.
- Confirm the everyday commands for a package manager, database, or deploy tool.
- Get a compact reference to paste into a prompt or an editor buffer.

Do not use Devhints as the only source for:

- Narrative explanations or tutorials. The official documentation linked from
  each sheet is the better source.
- Version-specific migration steps beyond the versions recorded on the sheet.
- Pricing, licensing, or support commitments for another product.

## How agents should use it

- Fetch a sheet at \`${site.url}/<slug>\`, for example ${site.url}/bash. The
  sitemap lists every published slug.
- Request the homepage with \`Accept: text/markdown\` to get a Markdown index.
- Read ${site.url}/sitemap.xml for the complete URL list, and
  ${site.url}/archive for retired sheets.
- Prefer a sheet's \`last_verified_with\` line when deciding whether its
  commands still apply.
- If a page returns 404, request it again with \`Accept: text/markdown\` for a
  machine-readable explanation and links to the index.

## Key pages

- [Homepage](${site.url}/): browse all cheatsheets by category.
- [Latest](${site.url}/latest): new and recently updated sheets.
- [Recipes](${site.url}/snippets): short, single-task guides.
- [Archive](${site.url}/archive): outdated, deprecated, and retired sheets.
- [About](${site.url}/about): who runs the site and how sheets are made.
- [Contact](${site.url}/contact): corrections, requests, and security reports.
- [Privacy](${site.url}/privacy): analytics, ads, and comments.
- [Sitemap](${site.url}/sitemap.xml): every sheet URL.
- [RSS](${site.url}/rss.xml): new cheatsheets.

## Popular cheatsheets

- [Bash](${site.url}/bash)
- [Git](${site.url}/git)
- [Vim](${site.url}/vim)
- [JavaScript](${site.url}/javascript)
- [React](${site.url}/react)
- [Docker](${site.url}/docker)
- [Kubernetes](${site.url}/kubectl)
- [PostgreSQL](${site.url}/postgresql)
- [Python](${site.url}/python)
- [HTTP status codes](${site.url}/http-status)

## Crawl policy

Search and AI answer crawlers may index the site. Model-training crawlers are
disallowed in ${site.url}/robots.txt. The content is reference material; check
the upstream project's license before redistributing it.
`

export function GET() {
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=10800, must-revalidate'
    }
  })
}
