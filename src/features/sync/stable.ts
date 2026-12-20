/** JSON with object keys sorted, so equal records compare equal whatever their key order. */
export function stableStringify(value: unknown): string {
  return JSON.stringify(value, (_k, v: unknown) =>
    v && typeof v === 'object' && !Array.isArray(v)
      ? Object.fromEntries(Object.entries(v).toSorted(([a], [b]) => (a < b ? -1 : 1)))
      : v,
  )
}

/** Writes only what differs: changed or new rows are put, rows gone from `after` deleted. */

/** Of two equally good candidates, always the same one, whichever device decides. */
export const tieBreak = <T>(x: T, y: T): T => (stableStringify(y) < stableStringify(x) ? y : x)
