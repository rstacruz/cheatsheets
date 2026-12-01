import type { SheetFrontmatter } from '../../types/SheetFrontmatter'

export type SheetTier = NonNullable<SheetFrontmatter['tier']>

type TierSource = {
  frontmatter: Pick<SheetFrontmatter, 'layout' | 'parent' | 'tier'>
}

/**
 * Effective review tier. Snippets inherit the tier of the index sheet named
 * by `parent`; other sheets use their own `tier:`.
 */
export function getSheetTier(
  page: TierSource,
  pages: Record<string, TierSource>
) {
  if (page.frontmatter.layout !== 'snippet') return page.frontmatter.tier

  const parentSlug = page.frontmatter.parent?.replace(/^\//, '')
  return parentSlug ? pages[parentSlug]?.frontmatter.tier : undefined
}
