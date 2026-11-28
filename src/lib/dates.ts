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

/** Formats a date as "Nov 2026", as used in t1 sheet titles. */

export function formatMonthYear(date: Date): string {
  return monthYear.format(date)
}

const DAY_MS = 86_400_000

export function formatRelativeDate(date: Date, now: Date = new Date()): string {
  const days = Math.floor(
    (Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()) -
      Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())) /
      DAY_MS
  )

  if (days <= 0) return 'today'
  if (days < 30) return `${days}d ago`
  if (days < 365) return `${Math.floor(days / 30)}mo ago`
  return `${Math.floor(days / 365)}y ago`
}
