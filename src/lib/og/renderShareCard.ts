import type { CSSProperties, ReactElement, ReactNode } from 'react'
import satori from 'satori'
import { SHARE_CARD_SIZE, type ShareCard } from './shareCard'

export type ShareCardVariant = 'split' | 'full-bleed'

export type ShareCardAssets = {
  /** Data URI for the sheet logo, already painted for a dark card. */
  logo: string | null
  /** Data URI for the devhints.io wordmark. */
  wordmark: string
  fonts: ShareCardFonts
}

export type ShareCardFont = {
  name: string
  data: Buffer | ArrayBuffer
  weight: 400 | 500 | 800
  style: 'normal'
}

export type ShareCardFonts = ShareCardFont[]

type CardProps = {
  style?: CSSProperties
  children?: ReactNode
  src?: string
}

type CardElement = ReactElement<CardProps>

const colors = {
  background: '#17172a',
  title: '#f3f5fc',
  subtitle: '#8784c3',
  chip: 'rgba(0, 0, 0, 0.24)',
  chipText: 'rgba(243, 245, 252, 0.85)'
} as const

function h(
  type: 'div' | 'img',
  props: CardProps,
  ...children: ReactNode[]
): CardElement {
  const childNodes =
    children.length === 0
      ? props.children
      : children.length === 1
        ? children[0]
        : children

  return { type, props: { ...props, children: childNodes }, key: null }
}

/**
 * Render a share card as SVG. Satori handles layout and text; SVG keeps the
 * renderer free of any image-encoding dependency.
 */

export async function renderShareCardSvg(
  card: ShareCard,
  assets: ShareCardAssets,
  variant: ShareCardVariant = 'split'
) {
  const svg = await satori(
    variant === 'split'
      ? splitLayout(card, assets)
      : fullBleedLayout(card, assets),
    {
      ...SHARE_CARD_SIZE,
      fonts: assets.fonts,
      onStyleError: (error) => console.warn('[satori]', error.message)
    }
  )

  return dropNoopClipping(svg)
}

/**
 * Satori wraps every element in a full-size `<mask>` and clip path to emulate
 * `overflow: hidden`. Both are visual no-ops here (the canvas already clips),
 * but each mask becomes an isolated render layer: librsvg takes seconds per
 * card, and resvg 2.6 panics on layers that fall outside the canvas entirely.
 */

function dropNoopClipping(svg: string) {
  return svg
    .replace(/<mask[^>]*>[\s\S]*?<\/mask>/g, '')
    .replace(/<clipPath[^>]*>[\s\S]*?<\/clipPath>/g, '')
    .replace(/ mask="url\([^"]*\)"/g, '')
    .replace(/ clip-path="url\([^"]*\)"/g, '')
}

/**
 * Title and subtitle on the left, the fragment field filling the right half
 * behind a left-to-right fade.
 */

function splitLayout(card: ShareCard, assets: ShareCardAssets) {
  return h(
    'div',
    {
      style: {
        ...frame(),
        padding: '56px 64px 64px'
      }
    },
    fragments(card, {
      count: 84,
      fontSize: '44px',
      opacity: 0.65,
      style: {
        top: '-145px',
        left: '330px',
        width: '1420px',
        height: '960px'
      }
    }),
    scrim('90deg', [
      [0, colors.background],
      [0.34, 'rgba(23, 23, 42, 0.96)'],
      [0.8, 'rgba(23, 23, 42, 0)']
    ]),
    scrim('0deg', [
      [0, colors.background],
      [0.16, 'rgba(23, 23, 42, 0.9)'],
      [0.5, 'rgba(23, 23, 42, 0)']
    ]),
    header(assets, '88px'),
    wordmark(assets),
    h(
      'div',
      {
        style: {
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          marginTop: 'auto',
          width: '820px'
        }
      },
      title(card, '62px'),
      subtitle(card, '28px')
    )
  )
}

/**
 * The fragment field covers the whole card; a bottom scrim lifts the title off
 * the chips.
 */

function fullBleedLayout(card: ShareCard, assets: ShareCardAssets) {
  return h(
    'div',
    {
      style: {
        ...frame(),
        padding: '48px 64px 64px'
      }
    },
    fragments(card, {
      count: 120,
      fontSize: '50px',
      opacity: 0.45,
      style: {
        top: '-160px',
        left: '-510px',
        width: '2240px',
        height: '1060px'
      }
    }),
    scrim('0deg', [
      [0, colors.background],
      [0.32, 'rgba(23, 23, 42, 0.96)'],
      [0.66, 'rgba(23, 23, 42, 0.45)'],
      [0.9, 'rgba(23, 23, 42, 0.12)']
    ]),
    scrim('180deg', [
      [0, 'rgba(23, 23, 42, 0.85)'],
      [0.25, 'rgba(23, 23, 42, 0)']
    ]),
    scrim('90deg', [
      [0, 'rgba(23, 23, 42, 0.85)'],
      [0.5, 'rgba(23, 23, 42, 0)']
    ]),
    header(assets, '76px'),
    wordmark(assets),
    h(
      'div',
      {
        style: {
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          marginTop: 'auto',
          width: '920px'
        }
      },
      title(card, '70px'),
      subtitle(card, '30px')
    )
  )
}

function frame(): CSSProperties {
  return {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    height: '100%',
    boxSizing: 'border-box',
    overflow: 'hidden',
    backgroundColor: colors.background,
    fontFamily: 'Manrope'
  }
}

function header(assets: ShareCardAssets, markSize: string) {
  return h(
    'div',
    {
      style: {
        position: 'relative',
        display: 'flex',
        alignItems: 'center'
      }
    },
    assets.logo
      ? h('img', {
          src: assets.logo,
          style: { width: markSize, height: markSize }
        })
      : h('div', { style: { display: 'flex' } })
  )
}

function wordmark(assets: ShareCardAssets) {
  return h('img', {
    src: assets.wordmark,
    style: {
      position: 'absolute',
      right: '64px',
      top: '549px',
      width: '168px',
      height: '17px',
      opacity: 0.32
    }
  })
}

function title(card: ShareCard, fontSize: string) {
  return h('div', {
    style: {
      display: 'flex',
      fontSize,
      fontWeight: 800,
      lineHeight: 1.05,
      wordSpacing: '0.08em',
      color: colors.title,
      WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    },
    children: card.title
  })
}

function subtitle(card: ShareCard, fontSize: string) {
  return h('div', {
    style: {
      display: 'flex',
      marginTop: '20px',
      fontSize,
      fontWeight: 500,
      lineHeight: 1.3,
      color: colors.subtitle,
      WebkitLineClamp: 1,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    },
    children: card.subtitle
  })
}

/**
 * A rotated flex-wrap field of fragment pills. Sheets without fragments get a
 * plain background: the field is simply empty.
 */

function fragments(
  card: ShareCard,
  options: {
    count: number
    fontSize: string
    opacity: number
    style?: CSSProperties
  }
) {
  const size = Number.parseFloat(options.fontSize)
  if (card.fragments.length === 0) {
    return h('div', { style: { display: 'flex' } })
  }

  const pills = Array.from({ length: options.count }, (_, index) => {
    const text = card.fragments[index % card.fragments.length]

    return h(
      'div',
      {
        style: {
          display: 'flex',
          flexShrink: 0,
          padding: `${size * 0.2}px ${size * 0.5}px`,
          borderRadius: '999px',
          backgroundColor: faded(
            colors.chip,
            options.opacity * [0.6, 0.9, 0.35][index % 3]
          ),
          color: faded(
            colors.chipText,
            options.opacity * [0.6, 0.9, 0.35][index % 3]
          ),
          fontFamily: 'Pixelify Sans',
          fontSize: options.fontSize,
          lineHeight: 1.1,
          whiteSpace: 'nowrap'
        }
      },
      text
    )
  })

  return h('div', {
    style: {
      position: 'absolute',
      display: 'flex',
      flexWrap: 'wrap',
      alignContent: 'flex-start',
      gap: `${size * 0.7}px`,
      height: '1600px',
      transform: 'rotate(-30deg)',
      ...options.style
    },
    children: pills
  })
}

/**
 * Multiply a colour's alpha. Chips use premixed alphas instead of CSS
 * opacity: one layer per chip makes rasterisers build a mask per pill, which
 * turns a 100ms render into seconds.
 */

function faded(color: string, factor: number) {
  const match = /^rgba\(([^,]+), ([^,]+), ([^,]+), ([^)]+)\)$/.exec(color)
  if (!match) return color

  const [, red, green, blue, alpha] = match
  return `rgba(${red}, ${green}, ${blue}, ${Number(alpha) * factor})`
}

/** A single gradient wash, used to fade chips out behind the text. */

function scrim(angle: string, stops: Array<[number, string]>) {
  const gradient = stops
    .map(([position, color]) => `${color} ${position * 100}%`)
    .join(', ')

  return h('div', {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      backgroundImage: `linear-gradient(${angle}, ${gradient})`
    }
  })
}
