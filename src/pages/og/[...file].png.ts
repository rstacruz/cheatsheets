import type { APIRoute, GetStaticPaths } from 'astro'
import { getPages } from '~/lib/page'
import { getShareCard, getShareCardHash } from '~/lib/og/shareCard'
import { renderShareCardSvg } from '~/lib/og/renderShareCard'
import { loadShareCardFonts } from '~/lib/og/fonts'
import { getLogoDataUri, getWordmarkDataUri } from '~/lib/og/logoAsset'
import { svgToPng } from '~/lib/og/png'

/**
 * Share cards for every sheet, at a content-addressed path:
 * `/og/<slug>.<hash>.png`. The hash changes with the card's text and marks,
 * so the URL is safe to cache forever (see public/_headers).
 */

export const prerender = true

const pages = await getPages()
const fonts = loadShareCardFonts()
const wordmark = getWordmarkDataUri()

export const getStaticPaths = (() =>
  Object.values(pages).map((page) => ({
    params: { file: `${page.slug}.${getShareCardHash(getShareCard(page))}` },
    props: { slug: page.slug }
  }))) satisfies GetStaticPaths

export const GET: APIRoute<{ slug: string }> = async ({ params, props }) => {
  const slug = props?.slug ?? (params.file ?? '').replace(/\.[0-9a-f]{16}$/, '')
  const page = pages[slug]

  if (!page) {
    return new Response('Not found', { status: 404 })
  }

  const card = getShareCard(page)
  const svg = await renderShareCardSvg(card, {
    logo: getLogoDataUri(card.logo),
    wordmark,
    fonts
  })

  return new Response(svgToPng(svg))
}
