import { CEFR_LEVELS, type CefrLevel } from '@/lib/db/types'

/**
 * The order in which starter words are introduced: easiest level first, and within a level
 * the collections take turns (one word from each in their order), so a day's new words
 * mix topics instead of being twenty kitchen words in a row. Stable and deterministic.
 */
export function orderForLearning<T extends { level: CefrLevel }>(
  groups: ReadonlyArray<readonly T[]>,
): T[] {
  const out: T[] = []
  for (const level of CEFR_LEVELS) {
    const queues = groups.map((g) => g.filter((item) => item.level === level))
    const longest = Math.max(0, ...queues.map((q) => q.length))
    for (let i = 0; i < longest; i++) {
      for (const queue of queues) {
        const item = queue[i]
        if (item) out.push(item)
      }
    }
  }
  return out
}
