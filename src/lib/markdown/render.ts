import rehypeShiki from '@shikijs/rehype'
import rehypeParse from 'rehype-parse'
import { bundledLanguages } from 'shiki'
import rehypeStringify from 'rehype-stringify'
import type { Element, ElementContent, Properties, Root } from 'hast'
import { unified } from 'unified'
import { visit } from 'unist-util-visit'
import { rehypeFigures } from './figures'
import { rehypeInlineHighlight } from './inlineHighlight'
import { renderMarkdown } from './index'
import { insertIntroCard, type IntroOptions } from './intro'
import { devhintsTheme } from './theme'
import { plugin as rehypeSectionize } from '@rstacruz/rehype-sectionize'
// AnTT grammar copied from anthropics/rattle@3237c149 (Apache-2.0).
// See antt.tmLanguage.README.md for provenance and refresh steps.
import anttGrammar from './antt.tmLanguage.json'

// `langs` replaces rehype-shiki's bundled default, so keep every bundled
// language here and append our own grammars.
const BUNDLED_LANGUAGES = Object.keys(bundledLanguages) as Array<
  keyof typeof bundledLanguages
>

const SHIKI_CONFIG = {
  theme: devhintsTheme,
  langs: [...BUNDLED_LANGUAGES, anttGrammar],
  langAlias: {
    blood: 'rust',
    dosini: 'ini',
    jinja2: 'jinja',
    rattle: 'rust',
    'splunk-spl': 'splunk'
  },
  // Tags with no Shiki grammar fall back to plain text
  fallbackLanguage: 'text',
  addLanguageClass: true
}

/** Splices nested `root` children into parent */
function unwrapRootChildren(tree: Root) {
  // Shiki wraps replacements in a `root` node, which HAST child unions
  // do not admit; reach it through a widened view of each child.
  const splice = (children: ElementContent[]): ElementContent[] =>
    children.flatMap((child) => {
      const widened = child as ElementContent | Root
      return widened.type === 'root'
        ? splice(widened.children as ElementContent[])
        : [child]
    })
  visit(tree, 'element', (node: Element) => {
    node.children = splice(node.children)
  })
}

/**
 * Shiki replaces `<pre>`, dropping hoisted attributes, and wraps the
 * replacement in a `root` node
 */

function createPrePropsPreserver() {
  const stash: Properties[] = []

  const classList = (
    value:
      | Properties['className']
      | string
      | number
      | boolean
      | Array<string | number>
      | null
      | undefined
  ) =>
    Array.isArray(value)
      ? value.map(String)
      : String(value ?? '')
          .split(/\s+/)
          .filter(Boolean)

  return {
    before: () => (tree: Root) => {
      visit(tree, 'element', (node: Element) => {
        if (node.tagName === 'pre') stash.push(node.properties ?? {})
      })
    },
    after: () => (tree: Root) => {
      unwrapRootChildren(tree)
      let index = 0
      visit(tree, 'element', (node: Element) => {
        if (node.tagName !== 'pre') return
        const original = stash[index++]
        if (!original) return
        const properties: Properties = { ...node.properties }
        // Shiki emits raw `class`/`tabindex`, not hast names
        const shikiClasses = classList(properties.className ?? properties.class)
        delete properties.class
        delete properties.style
        delete properties.tabIndex
        delete properties.tabindex
        const merged = [
          ...new Set([...shikiClasses, ...classList(original.className)])
        ]
        if (merged.length) properties.className = merged
        for (const [key, value] of Object.entries(original)) {
          if (key !== 'className') properties[key] = value
        }
        node.properties = properties
      })
    }
  }
}

const REHYPE_SECTIONIZE_CONFIG = [
  {
    level: 'h2',
    prelude: {
      enabled: true,
      tagName: 'section',
      properties: { className: 'h3-section-list' }
    },
    section: {
      addHeadingClass: true,
      tagName: 'section',
      properties: { className: 'h2-section' }
    },
    body: {
      addHeadingClass: true,
      enabled: true,
      tagName: 'div',
      properties: { className: 'body h3-section-list' }
    }
  },
  {
    level: 'h3',
    prelude: {
      enabled: false
    },
    section: {
      addHeadingClass: true,
      properties: { className: 'h3-section' },
      tagName: 'section'
    },
    body: {
      addHeadingClass: true,
      enabled: true,
      properties: { className: 'body' },
      tagName: 'div'
    }
  }
]

/**
 * Renders Markdown to HTML and applies some post-processing.
 */

export type RenderOptions = IntroOptions

export async function render(
  input: string,
  options: RenderOptions = {}
): Promise<{ html: string }> {
  let { html } = await renderMarkdown(input)
  html = addInitialH2(html)
  html = addH3s(html)
  html = await processRehype(html)
  html = removeBlankHeadings(html)
  html = await insertIntroCard(html, options)
  return { html }
}

// Inject extra H2 if needed. This fixes layout issues
function addInitialH2(html: string): string {
  if (html.trim().startsWith('<h2')) return html
  return `<h2></h2>\n${html}`
}

// Add extra H3's in cases of `h2 + (ul|p|ol)`
// Fixes layout issues in "Also see" sections (eg, /awscli)
// The blank H3's will be removed later
function addH3s(html: string): string {
  html = html.replace(
    /(\/h2>[\s\r\n]*)(<(?:ul|p|ol))/g,
    (_, closing, opening) => {
      return `${closing}<h3></h3>${opening}`
    }
  )
  return html
}

function removeBlankHeadings(html: string): string {
  return html.replace(/<h3><\/h3>/g, '').replace(/<h2><\/h2>/g, '')
}

/**
 * Runs through Rehype to add syntax highlighting and more.
 */

async function processRehype(inputHtml: string): Promise<string> {
  const preservePreProps = createPrePropsPreserver()
  const processResult = await unified()
    .use(rehypeParse)
    .use(preservePreProps.before)
    .use(rehypeShiki, SHIKI_CONFIG)
    .use(preservePreProps.after)
    .use(rehypeInlineHighlight)
    .use(rehypeStringify)
    // @ts-expect-error dunno how to fix this
    .use(rehypeSectionize, REHYPE_SECTIONIZE_CONFIG)
    .use(rehypeFigures)
    .process(inputHtml)

  let html = String(processResult)
  html = html
    .replace('<html><head></head><body>', '')
    .replace('</body></html>', '')
  return html
}
