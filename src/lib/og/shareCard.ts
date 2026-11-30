import type { SheetPage } from '~/lib/page'
import type { SheetLogo } from '~/types/SheetFrontmatter'

/** Output size, matching the Open Graph recommendation. */
export const SHARE_CARD_SIZE = { width: 1200, height: 630 } as const

/**
 * Bump when the card design changes so crawlers refetch every image. The
 * version feeds the URL hash, so a redesign invalidates old caches.
 */
export const SHARE_CARD_VERSION = '1'

export type ShareCard = {
  slug: string
  title: string
  subtitle: string
  fragments: string[]
  logo: SheetLogo | null
}

/**
 * The text and marks a card shows. Title and subtitle match the homepage
 * card; `link_title` is the short label snippets use there.
 */

export function getShareCard(page: Pick<SheetPage, 'slug' | 'frontmatter'>) {
  const frontmatter = page.frontmatter

  return {
    slug: page.slug,
    title: frontmatter.link_title ?? frontmatter.title ?? page.slug,
    subtitle: frontmatter.subtitle ?? '',
    fragments: frontmatter.fragments ?? [],
    logo: frontmatter.logo ?? null
  }
}

/**
 * Cache-busting hash over everything the image draws. FNV-1a keeps this
 * dependency-free and synchronous, so `getStaticPaths` can call it.
 */

export function getShareCardHash(card: ShareCard) {
  const input = JSON.stringify([
    SHARE_CARD_VERSION,
    card.title,
    card.subtitle,
    card.fragments,
    card.logo
  ])

  return fnv1a64(input)
}

/** Path for the generated image; the hash changes when the card content does. */

export function getShareCardPath(card: ShareCard) {
  return `/og/${card.slug}.${getShareCardHash(card)}.png`
}

function fnv1a64(input: string): string {
  const prime = 0x100000001b3n
  let hash = 0xcbf29ce484222325n

  for (let index = 0; index < input.length; index++) {
    hash ^= BigInt(input.charCodeAt(index))
    hash = (hash * prime) & 0xffffffffffffffffn
  }

  return hash.toString(16).padStart(16, '0')
}
