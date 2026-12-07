/* Accessors: get stuff from a page record. */

import type { SheetPage } from '../page'

type FrontmatterOnly = Pick<SheetPage, 'frontmatter'>

/** Listed in the homepage, sitemap, and related lists. */

export function isListed(page: FrontmatterOnly): boolean {
  return (
    page.frontmatter.category !== 'Hidden' &&
    !isDeprecated(page) &&
    !isArchived(page)
  )
}

/** Deprecated via flag or newer-sheet pointer. */

export function isDeprecated(page: FrontmatterOnly): boolean {
  return (
    page.frontmatter.deprecated === true ||
    Boolean(page.frontmatter.deprecated_by)
  )
}

export function isArchived(page: FrontmatterOnly): boolean {
  return Boolean(page.frontmatter.archived)
}

/** Snippet-layout sheets get a separate, condensed homepage list */
export function isSnippet(page: FrontmatterOnly): boolean {
  return page.frontmatter.layout === 'snippet'
}

/** Checks if a sheet is a test fixture (lives under tests/) */

export function isTestFixture(page: SheetPage): boolean {
  return page.slug.startsWith('tests/')
}
