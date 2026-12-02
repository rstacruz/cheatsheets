import { createNewSheetsFeed } from '~/lib/feeds'
import { getPages } from '~/lib/page'

export async function GET() {
  const pages = await getPages()
  return createNewSheetsFeed(pages)
}
