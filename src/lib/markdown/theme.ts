import type { ThemeRegistration } from 'shiki'

/**
 * Not `createCssVariablesTheme`: it ignores custom `tokenColors` and
 * emits `--shiki-token-*` variables instead of design tokens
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
