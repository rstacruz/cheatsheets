import { createFeed, getFeedItems, UPDATED_SHEETS_META } from '~/lib/feeds'
import { getPages } from '~/lib/page'

export async function GET() {
  const pages = await getPages()
  return createFeed(getFeedItems(pages, 'updated-sheets'), UPDATED_SHEETS_META)
}
