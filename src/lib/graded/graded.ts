import { CEFR_LEVELS, type CefrLevel } from '@/lib/db/types'

/** Anything graded by level and topic: reading texts, listening episodes. */
export interface GradedItem<T extends string> {
  id: string
  level: CefrLevel
  topic: T
}

/** '' means "any". */
export interface GradedFilter<T extends string> {
  level: CefrLevel | ''
  topic: T | ''
  /** Only items not finished yet. */
  todoOnly: boolean
}

/** Every level and topic, done or not. */
export const NO_GRADED_FILTER: GradedFilter<never> = { level: '', topic: '', todoOnly: false }

export function filterGraded<I extends GradedItem<string>>(
  items: readonly I[],
  filter: GradedFilter<I['topic']>,
  isDone: (id: string) => boolean,
): I[] {
  return items.filter(
    (item) =>
      (!filter.level || item.level === filter.level) &&
      (!filter.topic || item.topic === filter.topic) &&
      (!filter.todoOnly || !isDone(item.id)),
  )
}

/** Levels that have at least one item, in CEFR order. */
export const levelsOf = (items: readonly GradedItem<string>[]): CefrLevel[] =>
  CEFR_LEVELS.filter((l) => items.some((i) => i.level === l))

/** Topics (in their declared order) that have at least one item. */
export const topicsOf = <T extends string>(
  items: readonly GradedItem<T>[],
  topics: readonly T[],
): T[] => topics.filter((t) => items.some((i) => i.topic === t))
