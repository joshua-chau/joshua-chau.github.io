/**
 * Journal helpers: the order, heading and link ID of each entry.
 * The page uses them for both the "Entries" list and the entries, so they always agree.
 */
import type { CollectionEntry } from "astro:content";

type JournalEntry = CollectionEntry<"journal">;

/** Newest first. Two entries on the same day keep a fixed order (by file name). */
export function sortNewestFirst(entries: JournalEntry[]): JournalEntry[] {
  return [...entries].sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf() || b.id.localeCompare(a.id),
  );
}

/**
 * "October 25, 2025 — Starting My Personal Webpage".
 * The date is midnight UTC (see src/content.config.ts), so it's formatted in UTC;
 * otherwise a build machine west of UTC would show the day before.
 */
export function entryHeading(entry: JournalEntry): string {
  const date = entry.data.date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
  return `${date} — ${entry.data.title}`;
}

/**
 * Link ID from a heading, e.g. "october-25-2025-—-starting-my-personal-webpage".
 * Same rules as the browser code before the migration (the deleted src/js/modules/journal.js),
 * so links to existing entries keep working. Letters outside a–z are dropped, which
 * is why "February 16, 2026 — 除夕" becomes "february-16-2026-—-".
 */
export function entryId(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9\s\-–—]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}
