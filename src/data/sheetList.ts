/**
 * Shared shape for curated lists of sheets.
 *
 * Each entry carries the date it was ranked or added, so Featured and Trending
 * use the same shape without a wrapper object.
 */

export type SheetListEntry = {
  slug: string
  /** Full date, `YYYY-MM-DD`. */
  date: string
  /** Short editorial line for list pages; not every shelf renders it. */
  note?: string
}

export type SheetList = SheetListEntry[]
