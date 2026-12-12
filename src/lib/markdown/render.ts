import rehypeShiki from '@shikijs/rehype'
import rehypeParse from 'rehype-parse'
import rehypeStringify from 'rehype-stringify'
import type { Element, Properties, Root } from 'hast'
import { unified } from 'unified'
import { visit } from 'unist-util-visit'
import { rehypeFigures } from './figures'
import { rehypeInlineHighlight } from './inlineHighlight'
import { renderMarkdown } from './index'
import { insertIntroCard, type IntroOptions } from './intro'
import { devhintsTheme } from './theme'
import { plugin as rehypeSectionize } from '@rstacruz/rehype-sectionize'

const SHIKI_CONFIG = {
  theme: devhintsTheme,
  // Fence tag → bundled grammar, for tags Shiki does not bundle under
  // that name. (Prism's alias map ran the other way: canonical → tags.)
  langAlias: {
    dosini: 'ini',
    jinja2: 'jinja',
    'splunk-spl': 'splunk'
  },
  // `textile`, `gitignore`, `nohighlight`, … have no grammar and render
  // plain instead of failing the build.
  fallbackLanguage: 'text',
  addLanguageClass: true
}

/** Splices the children of any nested `root` nodes into their parent. */
function unwrapRootChildren(node: Element | Root): void {
  node.children = node.children.flatMap((child) => {
    if (child.type === 'root') {
      unwrapRootChildren(child)
      return child.children
    }
    if (child.type === 'element') unwrapRootChildren(child)
    return [child]
  })
}

/**
 * Shiki replaces every `<pre>` wholesale, dropping the attributes
 * `ial.ts` hoisted onto it (`-setup`, `data-highlight`, …) and adding
 * its own inline `style`/`tabIndex`, and wraps the replacement in a
 * `root` node (which downstream plugins like sectionize reject as a
 * section child). Stash the original properties before Shiki runs,
 * unwrap its replacements, and put the properties back afterwards, so
 * downstream plugins and `code.css` see the same `<pre>` as before.
 */
function createPrePropsPreserver() {
  const stash: Properties[] = []

  const classList = (value: Properties['className']) =>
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
        // Shiki writes raw `class`/`tabindex` keys instead of hast's
        // `className`/`tabIndex`; normalize before merging our own.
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
