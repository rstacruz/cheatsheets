/** Shared shape for curated sheet lists. */

export type SheetListEntry = {
  slug: string
  /** Full date, `YYYY-MM-DD`. */
  date: string
  /** Short editorial line for list pages; not every shelf renders it. */
  note?: string
}

export type SheetList = SheetListEntry[]
