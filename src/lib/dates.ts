const shortDate = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC'
})

const monthYear = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC'
})

/**
 * Formats a date as "Nov 25, 2026". YAML dates parse as UTC midnight, so
 * format in UTC to keep the day from shifting in western time zones.
 */

export function formatShortDate(date: Date): string {
  return shortDate.format(date)
}

/** Formats a date as "Nov 2026", as used in recently updated tiered titles. */
export function formatMonthYear(date: Date): string {
  return monthYear.format(date)
}

const DAY_MS = 86_400_000

function utcDayStart(date: Date) {
  return Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())
}

export function formatRelativeDate(date: Date, now: Date = new Date()): string {
  const days = Math.floor((utcDayStart(now) - utcDayStart(date)) / DAY_MS)

  if (days <= 0) return 'today'
  if (days < 30) return `${days}d ago`
  if (days < 365) return `${Math.floor(days / 30)}mo ago`
  return `${Math.floor(days / 365)}y ago`
}

/** True when `date` is no more than `days` days before `now`; future dates count. */
export function isWithinLastDays(
  date: Date,
  days: number,
  now: Date = new Date()
) {
  const elapsed = Math.floor((utcDayStart(now) - utcDayStart(date)) / DAY_MS)
  return elapsed <= days
}
