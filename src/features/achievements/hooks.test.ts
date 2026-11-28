import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '@/lib/db/db'
import { logActivity } from '@/lib/activity/activityRepo'
import type { QuizResult } from '@/lib/db/types'
import { loadAchievements } from './hooks'

describe('loadAchievements', () => {
  beforeEach(async () => {
    await Promise.all([db.activity.clear(), db.quizResults.clear()])
  })

  it('evaluates the activity log and counts only perfect quizzes', async () => {
    const at = Date.now()
    await logActivity({ type: 'reading', xp: 5, subject: 'A text', refId: 'text-1', at })
    const quiz: Omit<QuizResult, 'at' | 'correct'> = {
      config: {
        source: 'mixed',
        count: 5,
        collectionId: null,
        lessonIds: [],
        vocabKinds: [],
        seed: 'x',
      },
      total: 5,
      mistakes: [],
      durationSec: 60,
    }
    await db.quizResults.bulkAdd([
      { ...quiz, at, correct: 5 },
      { ...quiz, at: at + 1, correct: 3 },
    ])

    const list = await loadAchievements()
    const get = (id: string) => list.find((a) => a.id === id)
    expect(get('reading')).toMatchObject({ value: 1, level: 1 })
    expect(get('perfectQuiz')).toMatchObject({ value: 1, level: 1 })
    expect(get('xp')?.value).toBe(5)
  })
})
