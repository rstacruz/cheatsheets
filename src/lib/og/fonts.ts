import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { ShareCardFonts } from './renderShareCard'

const FONT_DIRECTORY = 'src/assets/fonts'

/** Load the committed TTFs. Satori cannot read the woff2 the site serves. */

export function loadShareCardFonts(): ShareCardFonts {
  const font = (file: string) =>
    readFileSync(join(process.cwd(), FONT_DIRECTORY, file))

  return [
    {
      name: 'Manrope',
      data: font('manrope-800.ttf'),
      weight: 800,
      style: 'normal'
    },
    {
      name: 'Manrope',
      data: font('manrope-500.ttf'),
      weight: 500,
      style: 'normal'
    },
    {
      name: 'Pixelify Sans',
      data: font('pixelify-sans-400.ttf'),
      weight: 400,
      style: 'normal'
    }
  ]
}
