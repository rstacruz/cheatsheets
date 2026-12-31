import grayMatter from 'gray-matter'

// Raw sources, mirroring the glob in `src/lib/page.ts`: `page.markdown`
// is gray-matter body-only and `page.frontmatter` is Zod-parsed (unknown
// keys stripped), so neither can see a `prism_languages` field — it was
// a Jekyll-era field with no reader since the Astro rewrite.
const files = import.meta.glob(
  [
    '../../../*.md',
    '../../../*/*.md',
    '!../../../README.md',
    '!../../../AGENTS.md',
    '!../../../CONTRIBUTING.md',
    '!../../../_docs/**',
    '!../../../artefacts/**',
    '!../../../404.md',
    '!../../../index.md',
    '!../../../index@2016.md'
  ],
  { eager: true, query: '?raw', import: 'default' }
) as Record<string, string>

test('no sheet declares prism_languages', () => {
  const offenders = Object.entries(files).flatMap(([path, raw]) =>
    'prism_languages' in grayMatter(raw).data ? [path] : []
  )
  expect(offenders).toEqual([])
})
