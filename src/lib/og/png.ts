import { Resvg } from '@resvg/resvg-js'

/**
 * Rasterise a card SVG. Cards carry glyph outlines, so no fonts are needed
 * and every environment renders the same pixels.
 */

export function svgToPng(svg: string) {
  // The SVG carries glyph outlines; skip the ~500ms system font scan.
  const resvg = new Resvg(svg, { font: { loadSystemFonts: false } })
  return resvg.render().asPng()
}
