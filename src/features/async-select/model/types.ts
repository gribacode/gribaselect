/** A search result. Use a unique value across all pages of a query. */
export type Choice = {
  /** Submitted through the hidden input when this choice is selected. */
  value: string;
  /** Displayed in the results and on the clear button. */
  label: string;
};

/**
 * Fetches one page of choices for the current search.
 *
 * @param query - Search text, initially an empty string.
 * @param page - One-based page number. A new search starts at 1.
 * @param signal - Pass to fetch so obsolete requests can stop early.
 * @returns Set `more` to true to offer the next page.
 * @throws Reject the promise to let the user retry the same page.
 */
export type LoadOptions = (
  query: string,
  page: number,
  signal: AbortSignal,
) => Promise<{ items: readonly Choice[]; more?: boolean }>;
