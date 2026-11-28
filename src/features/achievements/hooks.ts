import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '@/lib/db/db'
import { evaluateAll, type AchievementProgress } from './achievements'

/** Reads the whole activity log once and evaluates every achievement from it. */
export async function loadAchievements(): Promise<AchievementProgress[]> {
  const [events, quizzes] = await Promise.all([
    db.activity.orderBy('at').toArray(),
    db.quizResults.orderBy('at').toArray(),
  ])
  const perfectQuizzes = quizzes
    .filter((q) => q.total > 0 && q.correct === q.total)
    .map((q) => q.at)
  return evaluateAll({ events, perfectQuizzes })
}

/** Live achievements: re-evaluated whenever activity or quiz history changes. */
export function useAchievements(): AchievementProgress[] | undefined {
  return useLiveQuery(loadAchievements, [])
}
