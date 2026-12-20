import { CEFR_LEVELS, type CefrLevel, type Word } from '@/lib/db/types'

/** Which new words to introduce. Empty lists mean "any". */
export interface NewWordFilter {
  levels: readonly CefrLevel[]
  collectionIds: readonly string[]
}

/**
 * A new word worth introducing under the filter. Words without a level (your own, often)
 * always pass the level check: you added them because you want them.
 */
export function wantsNewWord(word: Word, { levels, collectionIds }: NewWordFilter): boolean {
  if (levels.length > 0 && word.level && !levels.includes(word.level)) return false
  if (collectionIds.length > 0 && !word.collectionIds.some((c) => collectionIds.includes(c)))
    return false
  return true
}

/** "Match my level": from the current level up to the target (A2 → B2 gives A2, B1, B2). */
export function levelsBetween(from: CefrLevel, to: CefrLevel): CefrLevel[] {
  const a = CEFR_LEVELS.indexOf(from)
  const b = CEFR_LEVELS.indexOf(to)
  return CEFR_LEVELS.slice(Math.min(a, b), Math.max(a, b) + 1)
}
