/**
 * Render share card PNGs for local review.
 *
 *   pnpm og:preview
 *   pnpm og:preview --slugs bash,css
 *
 * Writes to `artefacts/og/` (ephemeral, never committed). The site build
 * generates the same images into `dist/client/og/`.
 */

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import grayMatter from 'gray-matter'
import { SheetFrontmatterSchema } from '~/types/SheetFrontmatter'
import { listSheetFiles } from '~/lib/sheetFiles'
import { getShareCard, getShareCardPath } from '~/lib/og/shareCard'
import { renderShareCardSvg } from '~/lib/og/renderShareCard'
import { loadShareCardFonts } from '~/lib/og/fonts'
import { getLogoDataUri, getWordmarkDataUri } from '~/lib/og/logoAsset'
import { svgToPng } from '~/lib/og/png'

const OUTPUT_DIRECTORY = 'artefacts/og'

const args = process.argv.slice(2)
const flag = (name: string) =>
  args
    .find((argument) => argument.startsWith(`--${name}=`))
    ?.slice(name.length + 3)

const slugs =
  flag('slugs')?.split(',') ??
  listSheetFiles().map((file) => file.replace(/\.md$/, ''))

const assets = {
  logo: null,
  wordmark: getWordmarkDataUri(),
  fonts: loadShareCardFonts()
}

let rendered = 0

for (const slug of slugs) {
  const file = `${slug}.md`
  const card = getShareCard({
    slug,
    frontmatter: SheetFrontmatterSchema.parse(
      grayMatter(readFileSync(file, 'utf8')).data
    )
  })
  const svg = await renderShareCardSvg(card, {
    ...assets,
    logo: getLogoDataUri(card.logo)
  })
  const output = join(OUTPUT_DIRECTORY, `${slug}.png`)

  mkdirSync(dirname(output), { recursive: true })
  writeFileSync(output, svgToPng(svg))
  rendered++

  if (slugs.length < 20) {
    console.log(`${output}  ${getShareCardPath(card)}`)
  }
}

console.log(`Rendered ${rendered} card(s) to ${OUTPUT_DIRECTORY}`)
