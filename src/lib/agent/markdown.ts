import { site } from '~/config'

export const MARKDOWN_CONTENT_TYPE = 'text/markdown; charset=utf-8'

type MediaRange = { type: string; quality: number }

function parseAccept(accept: string): MediaRange[] {
  return accept.split(',').flatMap((part) => {
    const [rawType, ...rawParams] = part.trim().toLowerCase().split(';')
    const type = rawType.trim()
    if (!type) return []

    let quality = 1
    for (const param of rawParams) {
      const [key, value] = param.trim().split('=')
      if (key === 'q') {
        const parsed = Number(value)
        quality = Number.isFinite(parsed) ? parsed : 0
      }
    }

    return [{ type, quality }]
  })
}

function qualityFor(ranges: MediaRange[], type: string) {
  return ranges.reduce(
    (best, range) =>
      range.type === type ? Math.max(best, range.quality) : best,
    0
  )
}

/**
 * True when the request explicitly prefers Markdown over HTML.
 *
 * A bare `*\/*` or `text/*` does not count: browsers send those and still
 * expect HTML.
 */
export function acceptsMarkdown(accept: string | null) {
  if (!accept) return false

  const ranges = parseAccept(accept)
  const markdown = qualityFor(ranges, 'text/markdown')
  if (markdown <= 0) return false

  const html = qualityFor(ranges, 'text/html')
  return markdown >= html
}

/**
 * The Markdown representation of the homepage, served when an agent asks for
 * `Accept: text/markdown`.
 */
export function getHomeMarkdown() {
  return `# Devhints

> Devhints is a free collection of developer cheatsheets: concise, copyable
> references for command-line tools, languages, frameworks, and APIs.

## When to use this site

Use Devhints when you need to look something up quickly rather than read a
full tutorial:

- A command-line flag, subcommand, or configuration value.
- Language syntax and standard-library calls.
- A framework's setup, routing, or API conventions.
- A package manager, database, or deployment tool's everyday commands.

Devhints is a reference site. For narrative explanations, the official
documentation is a better source; most sheets link to it.

## Start here

- [All cheatsheets](${site.url}/) — browse by category.
- [Latest cheatsheets](${site.url}/latest) — new and recently updated sheets.
- [Recipes](${site.url}/snippets) — short, single-task guides.
- [Agent instructions](${site.url}/llms.txt) — when to use the site, how to
  fetch sheets, and licensing.
- [Sitemap](${site.url}/sitemap.xml) — every sheet URL.
- [About](${site.url}/about), [contact](${site.url}/contact), and
  [privacy](${site.url}/privacy).

## How to fetch a sheet

Every sheet lives at \`${site.url}/<slug>\`, for example
<\`${site.url}/bash>\`. The sitemap lists every slug. Request this page with
\`Accept: text/markdown\` to get this document.

Sheets are Markdown with layout classes. Treat the prose, commands, and code
blocks as the source.
`
}

/**
 * The Markdown response for a missing page. The status stays 404 so agents can
 * tell a missing sheet from an empty one.
 */
export function getNotFoundMarkdown(pathname: string) {
  const path = pathname.replace(/[`\r\n]/g, '').slice(0, 120) || '/'

  return `# 404 — Page not found

\`${path}\` is not a cheatsheet on devhints.io.

- [Browse all cheatsheets](${site.url}/)
- [Search cheatsheets](${site.url}/search)
- [Agent instructions and site index](${site.url}/llms.txt)
- [Sitemap](${site.url}/sitemap.xml)

The sheet may have been renamed or moved. Check the
[archive](${site.url}/archive), or
[open an issue](https://github.com/rstacruz/cheatsheets/issues) if you followed
a broken link.
`
}

export function markdownResponse(body: string, status = 200) {
  return new Response(body, {
    status,
    headers: {
      'Content-Type': MARKDOWN_CONTENT_TYPE,
      'Cache-Control': 'public, max-age=10800, must-revalidate',
      Vary: 'Accept'
    }
  })
}

/**
 * Keep the existing response (and its asset headers), but tell caches that
 * the representation depends on `Accept`.
 */
export function withVaryAccept(response: Response) {
  const headers = new Headers(response.headers)
  const vary = headers.get('Vary')

  if (!vary) {
    headers.set('Vary', 'Accept')
  } else if (!/(^|,)\s*accept\s*(,|$)/i.test(vary)) {
    headers.set('Vary', `${vary}, Accept`)
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  })
}
