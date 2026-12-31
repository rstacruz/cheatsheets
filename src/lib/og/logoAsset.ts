import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { SheetLogo } from '~/types/SheetFrontmatter'
import { resolveLogo, type ResolvedLogo } from '~/lib/logo-render'

/**
 * Inline a sheet logo as a data URI for Satori's `<img>`. Mono marks are
 * recoloured for the dark card; brand marks keep their own colours.
 */

export function getLogoDataUri(logo: SheetLogo | null) {
  if (!logo) return null

  const resolved = resolveLogo(logo)
  if (resolved.kind === 'img') return readSrcLogo(logo, resolved.src)

  const svg = readSetLogo(resolved)
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`
}

const WORDMARK_PATH = 'src/assets/devhints.svg'

/** The site wordmark lives in `src/assets/devhints.svg`. */

export function getWordmarkDataUri() {
  const svg = readFileSync(join(process.cwd(), WORDMARK_PATH), 'utf8')
  return `data:image/svg+xml;base64,${Buffer.from(paintWhite(svg)).toString('base64')}`
}

const RASTER_MIME: Record<string, string> = {
  '.png': 'image/png',
  '.webp': 'image/webp'
}

/** Raster marks (press-kit PNGs) inline as-is; SVG marks base64 as SVG. */

function readSrcLogo(logo: SheetLogo, src: string) {
  const path = join(process.cwd(), 'public', src)
  const mime = RASTER_MIME[src.slice(src.lastIndexOf('.'))]

  if (mime) {
    return `data:${mime};base64,${readFileSync(path).toString('base64')}`
  }

  const svg = readFileSync(path, 'utf8')
  const painted = logo.mono ? invertMono(svg) : paintWhite(svg)
  return `data:image/svg+xml;base64,${Buffer.from(painted).toString('base64')}`
}

function readSetLogo(resolved: ResolvedLogo) {
  if (resolved.kind !== 'svg') return ''

  const attributes = Object.entries(resolved.attributes)
    .flatMap(([key, value]) =>
      key === 'width' || key === 'height' ? [] : `${key}="${value}"`
    )
    .join(' ')

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" ${attributes}>`,
    paintWhite(resolved.body),
    '</svg>'
  ].join('')
}

/** `currentColor` resolves to the root's `color`; paint it white up front. */

function paintWhite(svg: string) {
  return svg.replaceAll('currentColor', '#ffffff')
}

/**
 * Mono marks are authored for a light background, so near-black fills and
 * strokes become white. Brand colours are left alone.
 */

function invertMono(svg: string) {
  return svg.replace(
    /\b(fill|stroke)="(#[0-9a-fA-F]{3,8}|black)"/g,
    (match, attribute, value) =>
      isDarkColor(value) ? `${attribute}="#ffffff"` : match
  )
}

function isDarkColor(value: string) {
  if (value === 'black') return true

  const hex = value.slice(1)
  const expanded =
    hex.length === 3
      ? hex
          .split('')
          .map((char) => char + char)
          .join('')
      : hex.slice(0, 6)

  const [red, green, blue] = [0, 2, 4].map((offset) =>
    Number.parseInt(expanded.slice(offset, offset + 2), 16)
  )

  return (red * 299 + green * 587 + blue * 114) / 255000 < 0.4
}
