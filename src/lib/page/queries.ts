import { categories } from '../../config'
import { featured as featuredList } from '../../data/featured'
import type { SheetPage } from '../page'
import { isListed, isSnippet, isTestFixture } from './accessors'

const defaultFeaturedSlugs = featuredList.map((entry) => entry.slug)

export type Category = {
  pages: SheetPage[]
  title: string
  id: string
}

/**
 * Returns categories and their corresponding pages.
 */

export function getPagesByCategory(
  pages: Record<string, SheetPage>,
  options?: { excludeSnippets?: boolean }
) {
  const { excludeSnippets = false } = options ?? {}
  const pageCategories: Record<string, Category> = {}

  for (const category of categories) {
    pageCategories[category] = { pages: [], title: category, id: category }
  }

  for (const page of Object.values(pages)) {
    if (!isListed(page)) continue
    if (excludeSnippets && isSnippet(page)) continue

    const categoryName = page.frontmatter.category ?? 'Others'
    if (!categoryName) continue

    let cat = pageCategories[categoryName]
    if (!cat) cat = pageCategories['Others']

    cat.pages.push(page)
  }
  return pageCategories
}

/**
 * Counts listed sheets, excluding hidden, deprecated, and archived ones.
 */
export function getListedSheetCount(pages: Record<string, SheetPage>): number {
  return Object.values(pages).filter(isListed).length
}

type DateKey = 'created_at' | 'updated'
type LatestOptions = { maxCount?: number }

function getPagesByDate(
  pages: Record<string, SheetPage>,
  key: DateKey,
  maxCount: number,
  onlySnippets: boolean
): SheetPage[] {
  return Object.values(pages)
    .filter((page) => isListed(page) && !isTestFixture(page))
    .filter((page) => isSnippet(page) === onlySnippets)
    .filter((page) => Boolean(page.frontmatter[key]))
    .sort((a, b) => {
      const byDate =
        (b.frontmatter[key]?.getTime() ?? 0) -
        (a.frontmatter[key]?.getTime() ?? 0)
      return byDate || a.slug.localeCompare(b.slug)
    })
    .slice(0, maxCount)
}

export function getNewPages(
  pages: Record<string, SheetPage>,
  options?: LatestOptions
): SheetPage[] {
  return getPagesByDate(pages, 'created_at', options?.maxCount ?? 30, false)
}

export function getUpdatedPages(
  pages: Record<string, SheetPage>,
  options?: LatestOptions
): SheetPage[] {
  return getPagesByDate(pages, 'updated', options?.maxCount ?? 20, false)
}

export function getNewRecipes(
  pages: Record<string, SheetPage>,
  options?: LatestOptions
): SheetPage[] {
  return getPagesByDate(pages, 'created_at', options?.maxCount ?? 20, true)
}

/**
 * Returns categories and their corresponding pages.
 */

export function getRecentPages(
  pages: Record<string, SheetPage>,
  options?: { maxCount?: number; excludeSnippets?: boolean }
): SheetPage[] {
  const { maxCount = 8, excludeSnippets = false } = options ?? {}

  // The recent list follows the active t1–t3 rotation, not best-effort t4.
  return Object.values(pages)
    .filter(
      (page) =>
        isListed(page) &&
        (page.frontmatter.tier === 't1' ||
          page.frontmatter.tier === 't2' ||
          page.frontmatter.tier === 't3') &&
        page.frontmatter.updated &&
        (!excludeSnippets || !isSnippet(page))
    )
    .sort(compare('desc', (page: SheetPage) => page.frontmatter.updated ?? ''))
    .slice(0, maxCount)
}

/**
 * Return featured pages for the home page
 */

export function getFeaturedPages(
  pages: Record<string, SheetPage>,
  options?: { maxCount?: number; slugs?: string[] }
) {
  const { maxCount = 8, slugs = defaultFeaturedSlugs } = options ?? {}
  const seen = new Set<string>()
  const featured: SheetPage[] = []

  for (const slug of slugs) {
    if (seen.has(slug)) continue
    seen.add(slug)

    const page = pages[slug]

    if (!page) throw new Error(`Unknown featured slug: ${slug}`)
    if (!isListed(page) || isSnippet(page) || isTestFixture(page)) continue

    featured.push(page)
  }

  return featured.slice(0, maxCount)
}

/** Snippet-layout sheets for the condensed homepage list */
export function getSnippetPages(pages: Record<string, SheetPage>): SheetPage[] {
  return Object.values(pages)
    .filter((page) => isListed(page) && isSnippet(page))
    .sort(
      compare('asc', (page: SheetPage) =>
        (
          page.frontmatter.link_title ??
          page.frontmatter.title ??
          page.slug
        ).toLowerCase()
      )
    )
}

/** Listed snippets grouped by nav category, with empty groups removed. */
export function getSnippetsByCategory(
  pages: Record<string, SheetPage>
): Category[] {
  const grouped = new Map<string, SheetPage[]>()

  for (const page of getSnippetPages(pages)) {
    const name = page.frontmatter.category
    const categoryName = name && categories.includes(name) ? name : 'Others'
    const group = grouped.get(categoryName)
    if (group) group.push(page)
    else grouped.set(categoryName, [page])
  }

  return categories.flatMap((category) => {
    const groupPages = grouped.get(category)
    if (!groupPages) return []
    return [{ id: category, title: category, pages: groupPages }]
  })
}

/**
 * Top pages (highest weight)
 */

export function getTopPages(
  pages: Record<string, SheetPage>,
  referencePage: SheetPage,
  options?: { maxCount?: number }
): SheetPage[] {
  const { maxCount = 6 } = options ?? {}

  return Object.values(pages)
    .filter((page) => isListed(page) && 'weight' in page.frontmatter)
    .filter((page) => page.slug !== referencePage.slug)
    .sort(compare('asc', (page: SheetPage) => page.slug ?? ''))
    .sort(compare('asc', (page: SheetPage) => page.frontmatter.weight ?? 0))
    .slice(0, maxCount)
}

/**
 * Top pages (highest weight)
 */

export function getRelatedPages(
  pages: Record<string, SheetPage>,
  referencePage: SheetPage,
  options?: { maxCount?: number }
): SheetPage[] {
  const { maxCount = 6 } = options ?? {}
  const category = referencePage.frontmatter.category

  return Object.values(pages)
    .filter((page) => isListed(page) && page.frontmatter.category === category)
    .filter((page) => page.slug !== referencePage.slug)
    .sort(compare('asc', (page: SheetPage) => page.slug ?? ''))
    .sort(compare('asc', (page: SheetPage) => page.frontmatter.weight ?? 0))
    .slice(0, maxCount)
}

/**
 * Returns archived sheets — hidden, deprecated, or archived — sorted by title.
 * Excludes test fixtures.
 */

export function getArchivedPages(
  pages: Record<string, SheetPage>
): SheetPage[] {
  return Object.values(pages)
    .filter((page) => !isListed(page) && !isTestFixture(page))
    .sort(
      compare('asc', (page: SheetPage) =>
        (page.frontmatter.title ?? page.slug).toLowerCase()
      )
    )
}

/**
 * Returns the index sheet a page points to via `parent`, or null when the
 * target is missing, unlisted, a snippet, a test fixture, or the page itself.
 */

export function getParentPage(
  pages: Record<string, SheetPage>,
  page: SheetPage
): SheetPage | null {
  const slug = page.frontmatter.parent?.replace(/^\//, '')
  if (!slug || slug === page.slug) return null
  const target = pages[slug]
  if (
    !target ||
    !isListed(target) ||
    isSnippet(target) ||
    isTestFixture(target)
  ) {
    return null
  }
  return target
}

/**
 * Returns the listed, non-fixture members of an index sheet, sorted by weight
 * then slug. The index sheet itself is excluded.
 */

export function getFamilyMembers(
  pages: Record<string, SheetPage>,
  parentPage: SheetPage
): SheetPage[] {
  return Object.values(pages)
    .filter(isListed)
    .filter((page) => !isTestFixture(page))
    .filter((page) => page.slug !== parentPage.slug)
    .filter((page) => page.frontmatter.parent === `/${parentPage.slug}`)
    .sort(compare('asc', (page: SheetPage) => page.slug))
    .sort(compare('asc', (page: SheetPage) => page.frontmatter.weight ?? 0))
}

/**
 * Returns the family around a page: its parent first, then other members, or
 * the members when the page is itself an index sheet.
 */

export function getFamilyPages(
  pages: Record<string, SheetPage>,
  page: SheetPage,
  options: { maxCount?: number } = {}
): SheetPage[] {
  const parentPage = getParentPage(pages, page)
  if (parentPage) {
    const otherMembers = getFamilyMembers(pages, parentPage).filter(
      (member) => member.slug !== page.slug
    )
    return [parentPage, ...otherMembers].slice(0, options.maxCount ?? 6)
  }
  return getFamilyMembers(pages, page).slice(0, options.maxCount ?? 24)
}

/**
 * Helper: Create a comparator function
 */

function compare<T>(
  direction: 'asc' | 'desc',
  accessor: (input: T) => number | string
) {
  const k = direction === 'desc' ? -1 : 1

  return (a: T, b: T): number => {
    const va = accessor(a)
    const vb = accessor(b)
    return k * (va === vb ? 0 : va > vb ? 1 : -1)
  }
}
