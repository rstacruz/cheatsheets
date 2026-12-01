import rss from '@astrojs/rss'
import { site } from '~/config'
import type { SheetPage } from '~/lib/page'
import { getNewPages, getNewRecipes, getUpdatedPages } from '~/lib/page/queries'
import { getDescription, getPageTitle, getPageURL } from '~/lib/seo/seo'

export const FEED_LIMIT = 50

export type FeedKind = 'new-sheets' | 'updated-sheets' | 'new-recipes'

export type FeedItem = {
  title: string
  description: string
  link: string
  pubDate: Date
}

type FeedMeta = { title: string; description: string }

const SOURCES = {
  'new-sheets': { get: getNewPages, date: 'created_at' },
  'updated-sheets': { get: getUpdatedPages, date: 'updated' },
  'new-recipes': { get: getNewRecipes, date: 'created_at' }
} as const

export const NEW_SHEETS_META: FeedMeta = {
  title: 'Devhints.io — new cheatsheets',
  description: 'Recently added cheatsheets on devhints.io.'
}

export const UPDATED_SHEETS_META: FeedMeta = {
  title: 'Devhints.io — updated cheatsheets',
  description: 'Recently updated cheatsheets on devhints.io.'
}

export const NEW_RECIPES_META: FeedMeta = {
  title: 'Devhints.io — new recipes',
  description: 'New single-task recipes on devhints.io.'
}

export function getFeedItems(
  pages: Record<string, SheetPage>,
  kind: FeedKind,
  maxCount = FEED_LIMIT
) {
  const { get, date } = SOURCES[kind]

  return get(pages, { maxCount }).map((page) => ({
    title: getPageTitle(page),
    description: getDescription(page),
    link: getPageURL(page),
    pubDate: page.frontmatter[date]!
  }))
}

export function createFeed(items: FeedItem[], meta: FeedMeta) {
  return rss({
    title: meta.title,
    description: meta.description,
    site: site.url,
    trailingSlash: false,
    customData: '<language>en</language>',
    items
  })
}

export function createNewSheetsFeed(
  pages: Record<string, SheetPage>,
  maxCount?: number
) {
  return createFeed(
    getFeedItems(pages, 'new-sheets', maxCount),
    NEW_SHEETS_META
  )
}
