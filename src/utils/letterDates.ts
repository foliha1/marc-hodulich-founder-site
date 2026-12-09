/**
 * Letters shown without a date.
 *
 * Ghost's own publish date is the source of truth. This list exists only until
 * the dates in Ghost are corrected — remove an entry to show that letter's
 * date again.
 */
const HIDDEN_DATES = new Set<string>(["the-founding-letter", "the-founding-letter-launch"]);

/**
 * True when a letter should be shown with no date at all.
 */
export const isDateHidden = (slug?: string | null): boolean =>
  !!slug && HIDDEN_DATES.has(slug);
