import {
  buildDays,
  classifyFile,
  parseLog,
  parseOptions,
  run,
  type Git
} from './list-sheet-growth'

const LOG = [
  '@@@aaaaaaa 2026-11-26',
  '',
  'A\tbat.md',
  'A\thow-to-undo-a-git-commit.md',
  'A\t_docs/notes.md',
  '',
  '@@@bbbbbbb 2026-11-27',
  '',
  'D\tbat.md',
  'A\tgit-commit.md'
].join('\n')

const OBJECTS: Record<string, string> = {
  'aaaaaaa:bat.md': '---\ntitle: Bat\n---\n',
  'aaaaaaa:how-to-undo-a-git-commit.md':
    '---\ntitle: How to undo a Git commit\nlayout: snippet\n---\n',
  'aaaaaaa:_docs/notes.md': '# Notes\n',
  'bbbbbbb^:bat.md': '---\ntitle: Bat\n---\n',
  'bbbbbbb:git-commit.md': '---\ntitle: Git commit\n---\n'
}

const git: Git = (args, input) => {
  if (args[0] === 'log') return Buffer.from(LOG)
  return Buffer.from(
    input!
      .trim()
      .split('\n')
      .map((spec) => {
        const body = OBJECTS[spec]
        return body === undefined
          ? `${spec} missing\n`
          : `${spec} blob ${Buffer.byteLength(body)}\n${body}\n`
      })
      .join('')
  )
}

const REPORT = [
  '4 markdown files added on 2 days: 1 snippet, 2 sheets, 1 other; 3 net.',
  '',
  '## By year',
  '',
  '| Year | +Snippet | +Sheet | +Other | Net |',
  '| --- | ---: | ---: | ---: | ---: |',
  '| 2026 | 1 | 2 | 1 | 3 |',
  '',
  '## By day',
  '',
  '| Date | +Snippet | +Sheet | +Other | -Snippet | -Sheet | -Other | Net |',
  '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
  '| 2026-11-26 | 1 | 1 | 1 | 0 | 0 | 0 | 3 |',
  '| 2026-11-27 | 0 | 1 | 0 | 0 | 1 | 0 | 0 |'
].join('\n')

it.each([
  [[], { since: undefined, json: false }],
  [['--json'], { since: undefined, json: true }],
  [['--since', '2026-11-26'], { since: '2026-11-26', json: false }]
] as const)('parses %j', (args, expected) => {
  expect(parseOptions([...args])).toEqual(expected)
})

it.each([
  ['--since', '2026-02-30'],
  ['--since', '26-11-28'],
  ['--limit', '2']
])('rejects %j', (...args) => {
  expect(() => parseOptions(args)).toThrow()
})

it.each([
  ['bat.md', '---\ntitle: Bat\n---\n', 'sheet'],
  ['how-to-undo-a-git-commit.md', '---\nlayout: snippet\n---\n', 'snippet'],
  ['quoted.md', '---\nlayout: "snippet"\n---\n', 'snippet'],
  ['legacy.md', '---\ntitle: [unclosed\n---\ntext\n', 'sheet'],
  ['_docs/notes.md', '---\nlayout: snippet\n---\n', 'other'],
  ['git-commit.md', '# no frontmatter\n', 'sheet']
] as const)('classifies %s as %s', (path, source, expected) => {
  expect(classifyFile(path, source)).toBe(expected)
})

test('parses additions and deletions from git log', () => {
  expect(parseLog(LOG)).toEqual([
    { hash: 'aaaaaaa', date: '2026-11-26', path: 'bat.md', added: true },
    {
      hash: 'aaaaaaa',
      date: '2026-11-26',
      path: 'how-to-undo-a-git-commit.md',
      added: true
    },
    {
      hash: 'aaaaaaa',
      date: '2026-11-26',
      path: '_docs/notes.md',
      added: true
    },
    { hash: 'bbbbbbb', date: '2026-11-27', path: 'bat.md', added: false },
    { hash: 'bbbbbbb', date: '2026-11-27', path: 'git-commit.md', added: true }
  ])
})

test('sorts days and counts additions and removals', () => {
  expect(
    buildDays(
      parseLog(LOG).map((change) => ({
        ...change,
        kind: change.path.includes('/') ? 'other' : 'sheet'
      }))
    )
  ).toEqual([
    {
      date: '2026-11-26',
      added: { snippet: 0, sheet: 2, other: 1 },
      removed: { snippet: 0, sheet: 0, other: 0 },
      net: 3
    },
    {
      date: '2026-11-27',
      added: { snippet: 0, sheet: 1, other: 0 },
      removed: { snippet: 0, sheet: 1, other: 0 },
      net: 0
    }
  ])
})

test('reports daily additions and removals', () => {
  expect(run([], { git, print: () => {} })).toBe(REPORT)
})

test('filters days with --since and emits JSON', () => {
  const json = JSON.parse(
    run(['--since', '2026-11-27', '--json'], { git, print: () => {} })
  )
  expect(json).toEqual([
    {
      date: '2026-11-27',
      added: { snippet: 0, sheet: 1, other: 0 },
      removed: { snippet: 0, sheet: 1, other: 0 },
      net: 0
    }
  ])
})
