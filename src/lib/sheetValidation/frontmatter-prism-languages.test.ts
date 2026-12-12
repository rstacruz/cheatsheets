import { collectSheetFindings } from './sheets'

/**
 * `prism_languages:` was a Jekyll-era frontmatter field naming the Prism
 * components to CDN-load per page. It has had no reader since the Astro
 * rewrite, and Shiki needs no per-sheet language list (the fence tag is
 * the only source of truth), so the field is rejected if it reappears.
 */
function findPrismLanguages(source: string) {
  const lines = source.split('\n')
  if (lines[0] !== '---') return []
  const end = lines.indexOf('---', 1)
  if (end === -1) return []
  return lines
    .slice(1, end)
    .flatMap((line, index) =>
      /^prism_languages\s*:/.test(line)
        ? [{ line: index + 2, text: line.trim() }]
        : []
    )
}

test('no sheet declares prism_languages', async () => {
  expect(await collectSheetFindings(findPrismLanguages)).toEqual([])
})
