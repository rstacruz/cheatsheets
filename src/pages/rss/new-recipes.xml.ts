import { createFeed, getFeedItems, NEW_RECIPES_META } from '~/lib/feeds'
import { getPages } from '~/lib/page'

export async function GET() {
  const pages = await getPages()
  return createFeed(getFeedItems(pages, 'new-recipes'), NEW_RECIPES_META)
}
