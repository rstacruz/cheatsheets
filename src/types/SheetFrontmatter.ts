import { z } from 'zod'

const NOTE_DATE =
  /\b(?:19|20)\d{2}-\d{1,2}(?:-\d{1,2})?\b|\b\d{1,2}[/-]\d{1,2}[/-](?:19|20)\d{2}\b|\b(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d{1,2}(?:st|nd|rd|th)?,?\s+(?:19|20)\d{2}\b|\b\d{1,2}\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+(?:19|20)\d{2}\b/i
const NOTE_PR = /#\d+\b/

const PARENT_SLUG =
  /^\/(?:[a-z0-9@_-]+(?:\.[a-z0-9@_-]+)*)(?:\/(?:[a-z0-9@_-]+(?:\.[a-z0-9@_-]+)*))?$/

export const SheetLinkSchema = z.object({
  title: z.string().min(1).describe('Link text.'),
  url: z.string().min(1).describe('Absolute URL or page-relative path.')
})

export type SheetLink = z.infer<typeof SheetLinkSchema>

export const SheetLogoSchema = z.union([
  z.object({
    set: z.enum(['logos', 'simple-icons', 'devicon', 'icon-park-outline']),
    name: z.string().trim().min(1).describe('Icon name within the set.'),
    mono: z
      .boolean()
      .optional()
      .describe('Dark artwork on a transparent canvas; inverted in dark mode.')
  }),
  z.object({
    src: z
      .string()
      .regex(/^\/assets\/logos\/[a-z0-9-]+\.svg$/, {
        message: 'Logo src must be an SVG under /assets/logos/'
      })
      .describe('SVG path under `/assets/logos/`.'),
    mono: z
      .boolean()
      .optional()
      .describe('Dark artwork on a transparent canvas; inverted in dark mode.')
  })
])

export type SheetLogo = z.infer<typeof SheetLogoSchema>

export const SheetFrontmatterSchema = z
  .object({
    title: z
      .union([z.string(), z.number()])
      .transform((x) => x.toString())
      .pipe(z.string())
      .optional()
      .describe('Sheet, H1, and <title> text. Falls back to the filename.'),
    link_title: z
      .string()
      .trim()
      .min(1)
      .optional()
      .describe(
        'Short title for link lists such as the homepage. Falls back to `title`.'
      ),

    subtitle: z
      .string()
      .trim()
      .min(1)
      .refine((value) => value.split(/\s+/).length <= 5, {
        message: 'Subtitle must be 5 words or fewer'
      })
      .optional()
      .describe('One-line description shown under the title (max 5 words).'),

    logo: SheetLogoSchema.optional().describe(
      'Square mark shown on homepage cards. Use `{ set, name }` for an Iconify mark or `{ src }` for an SVG under `/assets/logos/`; add `mono: true` for fixed-dark artwork.'
    ),

    category: z
      .string()
      .optional()
      .describe(
        'Nav group. `Hidden` unlists the sheet. Every group except `Others` holds 3-16 non-snippet sheets; `Others` holds at most 12.'
      ),
    parent: z
      .string()
      .trim()
      .regex(PARENT_SLUG, {
        message: 'parent must be a page slug like `/javascript`'
      })
      .refine(
        (value) => !value.split('/').some((segment) => segment.endsWith('.md')),
        { message: 'parent must omit the .md extension' }
      )
      .optional()
      .describe(
        'Parent index sheet this page belongs to (eg `/javascript`). Must resolve to a listed, non-snippet sheet.'
      ),
    weight: z.number().optional().describe('Sorts higher in the "top" lists.'),
    tags: z
      .string()
      .array()
      .optional()
      .describe('Free-form labels for the sheet.'),
    created_at: z
      .date()
      .describe('Date the sheet was first added. Required on every sheet.'),
    updated: z
      .date()
      .optional()
      .describe(
        '"Last updated" and recent lists. Also stamps the <title> of t1 sheets.'
      ),
    last_verified_with: z
      .string()
      .max(160)
      .refine((value) => !NOTE_DATE.test(value), {
        message:
          '`last_verified_with` must not contain dates; use versions only'
      })
      .refine((value) => !NOTE_PR.test(value), {
        message: '`last_verified_with` must not contain PR numbers'
      })
      .optional()
      .describe(
        'Versions the examples target (max 160 chars). Required for tiered sheets.'
      ),
    last_verified_at: z
      .date()
      .optional()
      .describe(
        'Date the sheet was last checked against upstream. Required for t1, t2, and t3 sheets; never before `updated`.'
      ),
    tier: z
      .enum(['t1', 't2', 't3', 't4'])
      .optional()
      .describe(
        'Review tier: t1 every 14 days, t2 every 28 days, t3 every 56 days, t4 best effort; see `_docs/tiers.md`. Snippets inherit it from `parent` and must not set it. A t1, t2, or t3 title updated in the last six weeks ends with the `updated` month and year.'
      ),
    layout: z
      .enum(['snippet'])
      .optional()
      .describe(
        'Page layout: `snippet` uses the two-column snippet cards and omits "cheatsheet" from the H1.'
      ),

    builder: z
      .enum(['curl'])
      .optional()
      .describe('Command builder shown above the reference.'),
    fragments: z
      .array(z.string().trim().min(1).max(16))
      .min(12)
      .max(20)
      .optional()
      .describe(
        'Short fragments shown muted with a bottom fade on the homepage card. Required for t1, t2, and t3 sheets.'
      ),
    keywords: z
      .string()
      .array()
      .optional()
      .describe(
        'Search keywords. Appears in meta descriptions, and helps in search.'
      ),
    seo_title: z
      .string()
      .trim()
      .max(60)
      .optional()
      .describe(
        'Full <title> override (max 60 chars). Defaults to "<title> cheatsheet", with " (Nov 2026)" appended for t1 sheets.'
      ),
    description: z
      .string()
      .trim()
      .transform((value) => value.replace(/\s+/g, ' '))
      .refine((value) => value.length <= 155, {
        message: 'Description must be 155 characters or fewer'
      })
      .optional()
      .describe('Full meta description, used verbatim (max 155 chars).'),
    deprecated: z
      .boolean()
      .optional()
      .describe(
        'Show a deprecation notice and unlist the sheet, like `category: Hidden`'
      ),
    deprecated_by: z
      .string()
      .optional()
      .describe('Name of newer sheet (also marks the sheet as deprecated)'),
    archived: z
      .string()
      .optional()
      .describe(
        'Archive note in Markdown. Unlists the sheet and renders the note in a notice.'
      ),
    intro: z
      .string()
      .max(500)
      .refine((value) => !/^[ \t\r]*$/m.test(value.trim()), {
        message: '`intro` must be a single paragraph'
      })
      .optional()
      .describe(
        'One Markdown paragraph (max 500 chars). Required except on snippet and archived sheets. Also used in meta descriptions.'
      ),
    links: z
      .array(SheetLinkSchema)
      .min(1)
      .max(4)
      .optional()
      .describe(
        'Links shown in the Introduction card (max 4). Required except on archived sheets.'
      )
  })
  .superRefine((value, ctx) => {
    const needsIntro = value.layout !== 'snippet' && !value.archived

    if (needsIntro && !value.intro) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['intro'],
        message: '`intro` is required except on snippet and archived sheets'
      })
    }

    if (value.layout === 'snippet' && value.tier) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['tier'],
        message: 'snippets inherit their tier from `parent`; do not set `tier`'
      })
    }

    if (!value.archived && !(value.links?.length ?? 0)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['links'],
        message: '`links` is required except on archived sheets'
      })
    }

    if (
      (value.tier === 't1' || value.tier === 't2' || value.tier === 't3') &&
      !value.last_verified_at
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['last_verified_at'],
        message: '`last_verified_at` is required for t1, t2, and t3 sheets'
      })
    }

    if (
      value.last_verified_at &&
      value.updated &&
      value.last_verified_at < value.updated
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['last_verified_at'],
        message: '`last_verified_at` must not be before `updated`'
      })
    }

    if (value.created_at && value.updated && value.created_at > value.updated) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['created_at'],
        message: '`created_at` must not be after `updated`'
      })
    }

    if (
      value.created_at &&
      value.last_verified_at &&
      value.created_at > value.last_verified_at
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['created_at'],
        message: '`created_at` must not be after `last_verified_at`'
      })
    }

    if (!value.tier) return
    if (
      (value.tier === 't1' || value.tier === 't2' || value.tier === 't3') &&
      !value.fragments
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['fragments'],
        message: '`fragments` is required for t1, t2, and t3 sheets'
      })
    }

    if (value.last_verified_with) return

    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['last_verified_with'],
      message: '`last_verified_with` is required for tiered sheets'
    })
  })

export type SheetFrontmatter = z.infer<typeof SheetFrontmatterSchema>
