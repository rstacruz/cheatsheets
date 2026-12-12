import type { ThemeRegistration } from 'shiki'

/**
 * The site palette as a Shiki theme, mirroring the old Prism `.token`
 * rules in `code.css`: keyword → `--link`, tag → `--link-strong`,
 * string/number/regex → `--highlight-text`, function/attr-name →
 * `--link-bright`, punctuation/operator → `--syntax-punctuation`,
 * comment → `--syntax-comment`. Unmapped scopes fall back to the editor
 * foreground, `--heading` (the `pre > code` colour).
 *
 * Registered directly rather than via `createCssVariablesTheme`, which
 * was probed to ignore custom `tokenColors` and emit `--shiki-token-*`
 * variables instead — direct registration puts the design tokens in the
 * inline styles, so `light-dark()` keeps driving them.
 */
export const devhintsTheme: ThemeRegistration = {
  name: 'devhints',
  type: 'dark',
  colors: {
    'editor.foreground': 'var(--heading)',
    'editor.background': 'var(--card)'
  },
  tokenColors: [
    {
      scope: ['comment', 'punctuation.definition.comment'],
      settings: { foreground: 'var(--syntax-comment)' }
    },
    {
      scope: ['keyword', 'keyword.control', 'storage.type', 'storage.modifier'],
      settings: { foreground: 'var(--link)' }
    },
    {
      scope: ['entity.name.tag', 'punctuation.definition.tag'],
      settings: { foreground: 'var(--link-strong)' }
    },
    {
      scope: [
        'string',
        'string.regexp',
        'constant.numeric',
        'constant.language',
        'constant.character'
      ],
      settings: { foreground: 'var(--highlight-text)' }
    },
    {
      scope: [
        'entity.name.function',
        'support.function',
        'meta.function-call',
        'entity.other.attribute-name'
      ],
      settings: { foreground: 'var(--link-bright)' }
    },
    {
      scope: ['punctuation', 'operator', 'keyword.operator'],
      settings: { foreground: 'var(--syntax-punctuation)' }
    }
  ]
}
