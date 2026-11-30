import { getPages } from '../page'
import { isListed } from '../page/accessors'
import { findDescriptionIssues } from '../seo/description'
import {
  isSheetSlug,
  loadBaseline,
  saveBaseline,
  updatingBaseline
} from './baseline'

const TITLE_MAX = 60
const T1_SUFFIX = 11
const CHEATSHEET = /\bcheatsheets?\b/i
const SEPARATOR = ' — '

function findTitleIssues(title: string, tier?: 't1' | 't2' | 't3') {
  const issues: string[] = []
  if (title.length > TITLE_MAX)
    issues.push(`seo_title too long (${title.length} characters)`)
  if (tier === 't1' && title.length + T1_SUFFIX > TITLE_MAX)
    issues.push(
      `t1 seo_title too long with date (${title.length}+${T1_SUFFIX})`
    )
  if (!CHEATSHEET.test(title)) issues.push('seo_title missing "cheatsheet"')
  if (!title.includes(SEPARATOR))
    issues.push('seo_title missing " — " separator')
  return issues
}

test('frontmatter/seo-fields: tiered sheets ship valid, unique metadata', async () => {
  const pages = await getPages()
  const findings: string[] = []
  const titles = new Map<string, string>()
  const descriptions = new Map<string, string>()

  for (const page of Object.values(pages)) {
    const { slug, frontmatter } = page
    if (!isSheetSlug(slug) || !isListed(page)) continue
    if (frontmatter.layout === 'snippet') continue

    const { tier, seo_title, description } = frontmatter
    const tiered = tier === 't1' || tier === 't2'

    if (tiered && !seo_title) findings.push(`${slug}: missing seo_title`)
    if (tiered && description == null)
      findings.push(`${slug}: missing description`)

    if (seo_title) {
      for (const issue of findTitleIssues(seo_title, tier))
        findings.push(`${slug}: ${issue}`)
      if (titles.has(seo_title)) findings.push(`${slug}: duplicate seo_title`)
      else titles.set(seo_title, slug)
    }

    if (description === '') findings.push(`${slug}: description empty`)
    else if (description) {
      for (const issue of findDescriptionIssues(description))
        findings.push(`${slug}: ${issue}`)
      if (descriptions.has(description))
        findings.push(`${slug}: duplicate description`)
      else descriptions.set(description, slug)
    }
  }

  findings.sort()
  if (updatingBaseline)
    return saveBaseline('frontmatter-seo-fields.json', findings)

  const allowed = new Set(
    loadBaseline<string[]>('frontmatter-seo-fields.json', [])
  )
  expect(findings.filter((finding) => !allowed.has(finding))).toEqual([])
})
