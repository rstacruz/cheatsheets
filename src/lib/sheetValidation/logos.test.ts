import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { featured } from '~/data/featured'
import { getPages } from '../page'
import { isListed, isSnippet } from '../page/accessors'
import { resolveLogo } from '../logo-render'
import { SheetFrontmatterSchema } from '~/types/SheetFrontmatter'

const MIN_RATIO = 0.8
const REQUIRED = {
  intro: 'Hello',
  links: [{ title: 'Docs', url: 'https://example.com' }]
}

const CREATED = { created_at: new Date('2020-01-01'), ...REQUIRED }

const MAX_RATIO = 1.25

const pagesWithLogos = async () => {
  const pages = await getPages()
  return Object.values(pages).filter((page) => page.frontmatter.logo)
}

describe('logo frontmatter', () => {
  it.each([
    { set: 'logos', name: 'react' },
    { set: 'icon-park-outline', name: 'layers' },
    { set: 'logos', name: 'codex', mono: true },
    { src: '/assets/logos/herdr.svg', mono: true },
    { src: '/assets/logos/rex.png' }
  ])('accepts %j', (logo) => {
    expect(SheetFrontmatterSchema.parse({ ...CREATED, logo }).logo).toEqual(
      logo
    )
  })

  it.each([
    { set: 'fa7-brands', name: 'react' },
    { set: 'logos' },
    { src: 'herdr.svg' },
    { set: 'logos', name: '' }
  ])('rejects %j', (logo) => {
    expect(() => SheetFrontmatterSchema.parse({ ...CREATED, logo })).toThrow()
  })
})

test('every logo resolves at build time', async () => {
  const pages = await pagesWithLogos()
  expect(pages.length).toBeGreaterThan(0)

  for (const page of pages) {
    expect(resolveLogo(page.frontmatter.logo!), page.slug).not.toBeNull()
  }
})

// Fixed size can clip an inline mark.
it.each([
  { set: 'icon-park-outline', name: 'layers' },
  { set: 'simple-icons', name: 'zod' }
] as const)('scales the %j mark to fill its slot', (logo) => {
  const resolved = resolveLogo(logo)
  expect(resolved?.kind).toBe('svg')
  if (resolved?.kind !== 'svg') return

  expect(resolved.attributes.width).toBe('100%')
  expect(resolved.attributes.height).toBe('100%')
})

test('every file logo exists under public/', async () => {
  for (const page of await pagesWithLogos()) {
    const logo = page.frontmatter.logo!
    if (!('src' in logo)) continue
    const path = join(process.cwd(), 'public', logo.src.replace(/^\//, ''))
    expect(existsSync(path), `${page.slug} is missing ${logo.src}`).toBe(true)
  }
})

// Relative dimensions shrink inside the fixed-size image slot.
test('file logos use absolute dimensions or viewBox only', async () => {
  for (const page of await pagesWithLogos()) {
    const logo = page.frontmatter.logo!
    if (!('src' in logo)) continue
    const path = join(process.cwd(), 'public', logo.src.replace(/^\//, ''))
    const root = readFileSync(path, 'utf8').match(/<svg\b[^>]*>/i)?.[0] ?? ''

    expect(root, `${page.slug} uses a relative width or height`).not.toMatch(
      /\b(?:width|height)\s*=\s*["'][^"']*(?:em|rem|ex|ch|%)[^"']*["']/i
    )
  }
})

// Tiers mark review cadence, not logo coverage.
test('every featured sheet has a logo', async () => {
  const pages = await getPages()

  expect(featured.length).toBeGreaterThan(0)

  for (const { slug } of featured) {
    const page = pages[slug]

    if (!page) throw new Error(`Missing featured sheet: ${slug}`)

    expect(
      page.frontmatter.logo,
      `${slug} is featured but has no logo`
    ).toBeDefined()
  }
})

test('every tiered sheet has a logo', async () => {
  const pages = Object.values(await getPages())
  const tiered = pages.filter((page) => page.frontmatter.tier)

  expect(tiered.length).toBeGreaterThan(0)

  for (const page of tiered) {
    expect(
      page.frontmatter.logo,
      `${page.slug} is ${page.frontmatter.tier} but has no logo`
    ).toBeDefined()
  }
})

test('no mark appears on more than three cheatsheets', async () => {
  const pages = Object.values(await getPages()).filter(
    (page) => isListed(page) && !isSnippet(page) && page.frontmatter.logo
  )
  const byMark = new Map<string, string[]>()

  for (const page of pages) {
    const logo = page.frontmatter.logo!
    const key =
      'src' in logo
        ? `src:${logo.src}${logo.mono ? ':mono' : ''}`
        : `set:${logo.set}:${logo.name}${logo.mono ? ':mono' : ''}`
    byMark.set(key, [...(byMark.get(key) ?? []), page.slug])
  }

  for (const [mark, slugs] of byMark) {
    expect(
      slugs.length,
      `${mark} appears on ${slugs.length} cheatsheets: ${slugs.join(', ')}`
    ).toBeLessThanOrEqual(3)
  }
})

// SVG marks size by viewBox; raster marks (press-kit PNGs) by pixel dimensions.
// PNG: width/height are big-endian 32-bit ints in IHDR. WebP (VP8X):
// width/height minus one as 24-bit little-endian ints.
const rasterDimensions = (bytes: Buffer): [number, number] | undefined => {
  if (bytes[0] === 0x89 && bytes[1] === 0x50) {
    return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)]
  }
  if (
    bytes.toString('ascii', 0, 4) === 'RIFF' &&
    bytes.toString('ascii', 12, 16) === 'VP8X'
  ) {
    return [1 + bytes.readUIntLE(24, 3), 1 + bytes.readUIntLE(27, 3)]
  }
  return undefined
}

test('all logo marks are square', async () => {
  for (const page of await pagesWithLogos()) {
    const logo = page.frontmatter.logo!
    const resolved = resolveLogo(logo)
    expect(resolved, `${page.slug} did not resolve`).not.toBeNull()
    if (!resolved) continue

    let width: number | undefined
    let height: number | undefined
    if (resolved.kind === 'svg') {
      const parts = resolved.attributes.viewBox.split(/[ ,]+/).map(Number)
      width = parts[2]
      height = parts[3]
    } else {
      const path = join(
        process.cwd(),
        'public',
        resolved.src.replace(/^\//, '')
      )
      const bytes = readFileSync(path)
      const raster = rasterDimensions(bytes)
      if (raster) {
        ;[width, height] = raster
      } else {
        const viewBox = bytes.toString('utf8').match(/viewBox="([^"]+)"/)?.[1]
        if (viewBox) {
          const parts = viewBox.split(/[ ,]+/).map(Number)
          width = parts[2]
          height = parts[3]
        }
      }
    }

    expect(
      width,
      `${page.slug} logo has no readable dimensions (viewBox or PNG/WebP size)`
    ).toBeDefined()
    if (!width || !height) continue
    const ratio = width / height

    expect(ratio, `${page.slug} is ${width}x${height}`).toBeGreaterThanOrEqual(
      MIN_RATIO
    )
    expect(ratio, `${page.slug} is ${width}x${height}`).toBeLessThanOrEqual(
      MAX_RATIO
    )
  }
})
