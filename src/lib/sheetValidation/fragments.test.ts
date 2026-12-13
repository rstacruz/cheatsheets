import { SheetFrontmatterSchema } from '~/types/SheetFrontmatter'

const twelve = Array.from({ length: 12 }, (_, index) => `f${index}`)
const twenty = Array.from({ length: 20 }, (_, index) => `f${index}`)
const CREATED_AT = new Date('2020-01-01')

const REQUIRED = {
  intro: 'Hello',
  links: [{ title: 'Docs', url: 'https://example.com' }]
}

const VERIFIED = {
  created_at: CREATED_AT,
  ...REQUIRED,
  last_verified_with: 'verified',
  last_verified_at: new Date('2026-11-28')
}

test('the schema requires fragments for t1, t2, and t3 sheets', () => {
  expect(() =>
    SheetFrontmatterSchema.parse({ ...VERIFIED, tier: 't1' })
  ).toThrow()
  expect(() =>
    SheetFrontmatterSchema.parse({ ...VERIFIED, tier: 't2' })
  ).toThrow()
  expect(() =>
    SheetFrontmatterSchema.parse({ ...VERIFIED, tier: 't3' })
  ).toThrow()
  expect(
    SheetFrontmatterSchema.parse({ ...VERIFIED, tier: 't1', fragments: twelve })
      .fragments
  ).toEqual(twelve)
  expect(
    SheetFrontmatterSchema.parse({ ...VERIFIED, tier: 't3', fragments: twelve })
      .fragments
  ).toEqual(twelve)
})

test('the schema allows untiered and t4 sheets to omit fragments', () => {
  expect(
    SheetFrontmatterSchema.parse({
      created_at: CREATED_AT,
      ...REQUIRED
    }).fragments
  ).toBeUndefined()
  expect(
    SheetFrontmatterSchema.parse({ ...VERIFIED, tier: 't4' }).fragments
  ).toBeUndefined()
})

test('the schema accepts 12 to 20 fragments', () => {
  expect(
    SheetFrontmatterSchema.parse({ ...VERIFIED, tier: 't1', fragments: twelve })
      .fragments
  ).toHaveLength(12)
  expect(
    SheetFrontmatterSchema.parse({ ...VERIFIED, tier: 't1', fragments: twenty })
      .fragments
  ).toHaveLength(20)
})

test('the schema rejects fewer than 12 or more than 20 fragments', () => {
  expect(() =>
    SheetFrontmatterSchema.parse({
      ...VERIFIED,
      tier: 't1',
      fragments: twelve.slice(0, 11)
    })
  ).toThrow()
  expect(() =>
    SheetFrontmatterSchema.parse({
      ...VERIFIED,
      tier: 't1',
      fragments: [...twenty, 'extra']
    })
  ).toThrow()
})

test('the schema caps each fragment at 16 characters', () => {
  expect(() =>
    SheetFrontmatterSchema.parse({
      ...VERIFIED,
      tier: 't1',
      fragments: [...twelve.slice(0, 11), 'x'.repeat(17)]
    })
  ).toThrow()
  expect(
    SheetFrontmatterSchema.parse({
      ...VERIFIED,
      tier: 't1',
      fragments: [...twelve.slice(0, 11), 'x'.repeat(16)]
    }).fragments
  ).toContain('x'.repeat(16))
})
