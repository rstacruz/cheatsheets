import { env } from 'cloudflare:workers'
import type { APIContext } from 'astro'
import type Fuse from 'fuse.js'
import {
  parseFuse,
  type ExternalSearchData,
  type Row
} from '~/lib/fuseSearch/fuseSearch'
import {
  getServerRedirectSlug,
  MAX_QUERY_LENGTH
} from '~/lib/fuseSearch/serverRedirect'

export const prerender = false

let cachedFuse: Promise<Fuse<Row>> | undefined

function getAssetsFetch() {
  const assets = env.ASSETS
  if (assets) {
    return (input: RequestInfo | URL, init?: RequestInit) =>
      assets.fetch(input, init)
  }
  return undefined
}

async function loadFuse(fetchIndex: typeof fetch, url: URL) {
  const response = await fetchIndex(new URL('/searchindex.json', url))
  if (!response.ok) {
    throw new Error(`Failed to load search index: ${response.status}`)
  }
  const data = (await response.json()) as ExternalSearchData
  return parseFuse(data)
}

function getFuse(fetchIndex: typeof fetch, url: URL) {
  cachedFuse ??= loadFuse(fetchIndex, url).catch((error) => {
    cachedFuse = undefined
    throw error
  })
  return cachedFuse
}

/**
 * The browse page is prerendered at a different path, so the query string is
 * passed through for the client-side search UI to pick up.
 */
function browsePageUrl(url: URL) {
  return new URL(`/search-browse${url.search}`, url)
}

async function browseResponse(url: URL, fetchAsset: typeof fetch) {
  const response = await fetchAsset(browsePageUrl(url))
  const headers = new Headers(response.headers)
  headers.set('Cache-Control', 'private, no-store')
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  })
}

export async function GET({ url }: APIContext) {
  const query = url.searchParams.get('q')?.trim() ?? ''
  const fetchAsset = getAssetsFetch() ?? fetch

  if (!query || query.length > MAX_QUERY_LENGTH) {
    return browseResponse(url, fetchAsset)
  }

  try {
    const fuse = await getFuse(fetchAsset, url)
    const slug = getServerRedirectSlug(query, fuse)
    if (slug) {
      return new Response(null, {
        status: 302,
        headers: {
          Location: new URL(`/${slug}`, url).toString(),
          'Cache-Control': 'private, no-store'
        }
      })
    }
  } catch {}

  return browseResponse(url, fetchAsset)
}
