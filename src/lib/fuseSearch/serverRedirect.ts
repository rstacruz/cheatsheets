import type Fuse from 'fuse.js'
import type { Row } from './fuseSearch'
import { RESULT_LIMIT } from './searchConfig'
import { getInitialRedirectSlug } from './searchLanding'

export const MAX_QUERY_LENGTH = 100

/** The slug to redirect to on a search landing, if the query has one hit. */
export function getServerRedirectSlug(
  query: string,
  fuse: Fuse<Row>
): string | null {
  const trimmed = query.trim()
  if (!trimmed || trimmed.length > MAX_QUERY_LENGTH) return null

  const slugs = fuse
    .search(trimmed, { limit: RESULT_LIMIT })
    .map((hit) => hit.item.slug)
  return getInitialRedirectSlug(trimmed, slugs)
}
