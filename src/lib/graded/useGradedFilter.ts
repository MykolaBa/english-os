import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { CEFR_LEVELS } from '@/lib/db/types'
import { parseOneOf } from '@/lib/guards'
import type { GradedFilter } from './graded'

/** Reads a filter from the URL (?level=B1&topic=it&todo=1); unknown values mean "any". */
export function gradedFilterFromParams<T extends string>(
  params: URLSearchParams,
  topics: readonly T[],
): GradedFilter<T> {
  return {
    level: parseOneOf(CEFR_LEVELS, params.get('level')) ?? '',
    topic: parseOneOf(topics, params.get('topic')) ?? '',
    todoOnly: params.get('todo') === '1',
  }
}

export function gradedFilterToParams(filter: GradedFilter<string>): URLSearchParams {
  const params = new URLSearchParams()
  if (filter.level) params.set('level', filter.level)
  if (filter.topic) params.set('topic', filter.topic)
  if (filter.todoOnly) params.set('todo', '1')
  return params
}

/**
 * Level/topic/to-do filters kept in the URL, so Back from a text restores them and a
 * filtered list can be bookmarked. `replace` avoids a history entry per change.
 */
export function useGradedFilter<T extends string>(topics: readonly T[]) {
  const [params, setParams] = useSearchParams()
  const filter = useMemo(() => gradedFilterFromParams(params, topics), [params, topics])
  const setFilter = useCallback(
    (next: GradedFilter<T>) => setParams(gradedFilterToParams(next), { replace: true }),
    [setParams],
  )
  return [filter, setFilter] as const
}
