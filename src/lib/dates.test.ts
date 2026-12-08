import {
  formatMonthYear,
  formatRelativeDate,
  formatShortDate,
  isWithinLastDays
} from './dates'

test.each([
  ['2026-11-25', 'Nov 25, 2026'],
  ['2026-01-05', 'Jan 5, 2026'],
  ['2026-12-31T23:00:00Z', 'Dec 31, 2026']
])('formats %s as %s', (input, expected) => {
  expect(formatShortDate(new Date(input))).toEqual(expected)
})

test.each([
  ['2026-11-25', 'Nov 2026'],
  ['2026-01-05', 'Jan 2026']
])('formats %s as %s for month-year', (input, expected) => {
  expect(formatMonthYear(new Date(input))).toEqual(expected)
})

test.each([
  ['2026-11-28', '2026-11-28', 'today'],
  ['2026-11-27', '2026-11-28', '1d ago'],
  ['2026-11-25', '2026-11-28', '3d ago'],
  ['2026-10-28', '2026-11-28', '1mo ago'],
  ['2025-11-28', '2026-11-28', '1y ago'],
  ['2026-12-01', '2026-11-28', 'today']
])('formats %s relative to %s as %s', (date, now, expected) => {
  expect(formatRelativeDate(new Date(date), new Date(now))).toEqual(expected)
})

test.each([
  ['2026-12-09', '2026-12-09', 42, true],
  ['2026-11-27', '2026-12-09', 42, true],
  ['2026-10-28', '2026-12-09', 42, true],
  ['2026-10-27', '2026-12-09', 42, false],
  ['2026-12-10', '2026-12-09', 42, true]
])('isWithinLastDays(%s, %s, %s) is %s', (date, now, days, expected) => {
  expect(isWithinLastDays(new Date(date), days, new Date(now))).toBe(expected)
})
