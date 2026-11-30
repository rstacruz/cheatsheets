/**
 * Render sample share cards for design review.
 *
 *   pnpm og:preview
 *   pnpm og:preview --slugs bash,react --variants split
 *
 * Writes PNGs to artefacts/og-spike/ (ephemeral, never committed).
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import grayMatter from 'gray-matter'
import { SheetFrontmatterSchema } from '~/types/SheetFrontmatter'
import {
  getShareCard,
  getShareCardPath,
  type ShareCard
} from '~/lib/og/shareCard'
import {
  renderShareCardSvg,
  type ShareCardAssets,
  type ShareCardVariant
} from '~/lib/og/renderShareCard'
import { loadShareCardFonts } from '~/lib/og/fonts'
import { getLogoDataUri, getWordmarkDataUri } from '~/lib/og/logoAsset'
import { svgToPng } from '~/lib/og/png'

const DEFAULT_SLUGS = [
  'bash',
  'react',
  'codex-headless-tasks',
  '101',
  'moment-timezone-convert'
]

const OUTPUT_DIRECTORY = 'artefacts/og-spike'

const args = process.argv.slice(2)
const flag = (name: string) =>
  args
    .find((argument) => argument.startsWith(`--${name}=`))
    ?.slice(name.length + 3)

const slugs = flag('slugs')?.split(',') ?? DEFAULT_SLUGS
const variants = (flag('variants')?.split(',') ?? [
  'split',
  'full-bleed'
]) as ShareCardVariant[]

const assets: ShareCardAssets = {
  logo: null,
  wordmark: getWordmarkDataUri(),
  fonts: loadShareCardFonts()
}

mkdirSync(OUTPUT_DIRECTORY, { recursive: true })

for (const slug of slugs) {
  const file = `${slug}.md`

  if (!existsSync(file)) {
    console.error(`No sheet named "${slug}"`)
    process.exitCode = 1
    continue
  }

  const card = readShareCard(file)

  for (const variant of variants) {
    const svg = await renderShareCardSvg(
      card,
      { ...assets, logo: getLogoDataUri(card.logo) },
      variant
    )
    const output = join(OUTPUT_DIRECTORY, `${slug}--${variant}.png`)
    writeFileSync(output, svgToPng(svg))
    console.log(`${output}  ${getShareCardPath(card)}`)
  }
}

function readShareCard(file: string): ShareCard {
  const { data } = grayMatter(readFileSync(file, 'utf8'))

  return getShareCard({
    slug: file.replace(/\.md$/, ''),
    frontmatter: SheetFrontmatterSchema.parse(data)
  })
}
