import { readFileSync } from 'node:fs'
import { resolve, sep } from 'node:path'
import type { Element, ElementContent, Properties, Root } from 'hast'
import rehypeParse from 'rehype-parse'
import { unified } from 'unified'
import { visit } from 'unist-util-visit'

/**
 * Turns an image with `.-figure` into a card figure.
 *
 *   ![Alt text](/assets/illustrations/orca-tabs.svg "Caption")
 *   <!-- {: .-figure } -->
 *
 * Local SVGs are inlined so they inherit the site's CSS tokens and follow the
 * light/dark theme. Raster images stay as `<img>` and are served from `public`.
 */

export const FIGURE_CLASS = '-figure'
export const ILLUSTRATIONS_DIR = '/assets/illustrations/'

const PUBLIC_DIR = resolve(process.cwd(), 'public')

export function rehypeFigures() {
  return (tree: Root) => {
    visit(tree, 'element', (node, index, parent) => {
      if (!parent || index === undefined) return
      if (node.tagName !== 'p' || !hasClass(node, FIGURE_CLASS)) return

      const image = findImage(node)
      if (!image) return

      const src = stringProperty(image.properties.src)
      const alt = stringProperty(image.properties.alt) ?? ''
      const caption = stringProperty(image.properties.title)

      const media = inlineSvg(src, alt) ?? keepImage(image)
      const children: ElementContent[] = [media]
      if (caption) {
        children.push({
          type: 'element',
          tagName: 'figcaption',
          properties: {},
          children: [{ type: 'text', value: caption }]
        })
      }

      parent.children[index] = {
        type: 'element',
        tagName: 'figure',
        properties: { ...node.properties },
        children
      }
    })
  }
}

/** The paragraph must hold one image and no other content */
function findImage(node: Element): Element | undefined {
  let image: Element | undefined

  for (const child of node.children) {
    if (child.type === 'text' && child.value.trim() === '') continue
    if (child.type === 'element' && child.tagName === 'img' && !image) {
      image = child
      continue
    }
    return undefined
  }

  return image
}

function inlineSvg(src: string | undefined, alt: string): Element | undefined {
  if (!src?.startsWith(ILLUSTRATIONS_DIR) || !src.endsWith('.svg')) return

  const file = resolve(PUBLIC_DIR, `.${src}`)
  const root = resolve(PUBLIC_DIR, `.${ILLUSTRATIONS_DIR}`)
  if (!file.startsWith(`${root}${sep}`)) return

  let html: string
  try {
    html = readFileSync(file, 'utf8')
  } catch (error) {
    throw new Error(`Figure not found: ${src}`, { cause: error })
  }

  const parsed = unified().use(rehypeParse, { fragment: true }).parse(html)
  const svg = parsed.children.find(
    (child): child is Element =>
      child.type === 'element' && child.tagName === 'svg'
  )
  if (!svg) throw new Error(`Figure has no <svg> root: ${src}`)

  svg.properties = { ...svg.properties, role: 'img' }
  if (alt) svg.properties['aria-label'] = alt
  else svg.properties['aria-hidden'] = 'true'

  return svg
}

/** Copies the image without its caption-only `title` attribute */
function keepImage(image: Element): Element {
  const properties: Properties = { ...image.properties }
  delete properties.title

  return {
    type: 'element',
    tagName: 'img',
    properties,
    children: []
  }
}

function hasClass(node: Element, className: string): boolean {
  const value = node.properties.className
  const list = Array.isArray(value) ? value : [value]
  return list.map(String).includes(className)
}

function stringProperty(value: Properties[string]): string | undefined {
  if (value === undefined || value === null || value === '') return undefined
  return String(value)
}
