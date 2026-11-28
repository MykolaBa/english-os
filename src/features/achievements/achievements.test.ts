import { describe, expect, it } from 'vitest'
import type { ActivityEvent, ActivityType } from '@/lib/db/types'
import {
  ACHIEVEMENTS,
  AREA_COUNT,
  closestNext,
  earnedSince,
  earnedTiers,
  evaluate,
  evaluateAll,
  type AchievementFacts,
} from './achievements'

const DAY = 86_400_000
const start = new Date(2026, 10, 1, 9).getTime() // 1 Nov 2026, 09:00 local

let nextId = 1
/** An event `dayOffset` days after 1 Nov (local), `minute` minutes past nine. */
function ev(
  type: ActivityType,
  dayOffset: number,
  xp = 1,
  refId?: string,
  minute = 0,
): ActivityEvent {
  const at = start + dayOffset * DAY + minute * 60_000
  const d = new Date(at)
  const day = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  return { id: nextId++, type, at, day, xp, subject: refId ?? type, refId }
}

const facts = (events: ActivityEvent[], perfectQuizzes: number[] = []): AchievementFacts => ({
  events: events.toSorted((a, b) => a.at - b.at),
  perfectQuizzes,
})

const byId = (id: (typeof ACHIEVEMENTS)[number]['id']) => {
  const def = ACHIEVEMENTS.find((a) => a.id === id)
  if (!def) throw new Error(id)
  return def
}

describe('achievement definitions', () => {
  it('have unique ids and rising targets', () => {
    expect(new Set(ACHIEVEMENTS.map((a) => a.id)).size).toBe(ACHIEVEMENTS.length)
    for (const a of ACHIEVEMENTS) {
      expect(a.tiers[0]).toBeGreaterThan(0)
      expect(a.tiers[1]).toBeGreaterThan(a.tiers[0])
      expect(a.tiers[2]).toBeGreaterThan(a.tiers[1])
    }
  })

  it('start at zero with no history', () => {
    for (const a of evaluateAll(facts([]))) {
      expect(a.value).toBe(0)
      expect(a.level).toBe(0)
      expect(a.ratio).toBe(0)
      expect(a.next).toBe(a.tiers[0]?.target)
    }
  })
})

describe('streak', () => {
  it('records when the longest run reached each level, even after it broke', () => {
    // Days 0–2 (a 3-day run), a gap, then days 5–6.
    const events = [0, 1, 2, 5, 6].map((d) => ev('review', d))
    const streak = evaluate(byId('streak'), facts(events))
    expect(streak.value).toBe(3)
    expect(streak.level).toBe(1)
    expect(streak.tiers[0]?.earnedAt).toBe(start + 2 * DAY)
    expect(streak.next).toBe(7)
  })

  it('counts several events on one day once', () => {
    const events = [ev('review', 0), ev('quiz', 0, 1, undefined, 5), ev('review', 1)]
    expect(evaluate(byId('streak'), facts(events)).value).toBe(2)
    expect(evaluate(byId('studyDays'), facts(events)).value).toBe(2)
  })
})

describe('counts and distinct items', () => {
  it('counts different lessons, not attempts', () => {
    const events = [
      ev('grammar_lesson', 0, 5, 'present-simple'),
      ev('grammar_lesson', 1, 5, 'present-simple'),
      ev('grammar_lesson', 2, 5, 'articles'),
    ]
    const grammar = evaluate(byId('grammar'), facts(events))
    expect(grammar.value).toBe(2)
    expect(grammar.level).toBe(1)
    expect(grammar.tiers[0]?.earnedAt).toBe(start)
  })

  it('earns every level once the top target is passed', () => {
    const events = Array.from({ length: 16 }, (_, i) => ev('writing', i, 10, `w${i}`))
    const writing = evaluate(byId('writing'), facts(events))
    expect(writing.level).toBe(3)
    expect(writing.next).toBeUndefined()
    expect(writing.ratio).toBe(1)
    expect(writing.tiers.map((t) => t.earnedAt)).toEqual([start, start + 4 * DAY, start + 14 * DAY])
  })

  it('uses perfect quizzes from quiz history', () => {
    const perfect = evaluate(byId('perfectQuiz'), facts([], [start, start + DAY]))
    expect(perfect.value).toBe(2)
    expect(perfect.tiers[0]?.earnedAt).toBe(start)
  })
})

describe('XP', () => {
  it('adds up XP and finds the best single day', () => {
    const events = [ev('review', 0, 30), ev('quiz', 0, 25, undefined, 10), ev('review', 1, 40)]
    expect(evaluate(byId('xp'), facts(events)).value).toBe(95)
    const best = evaluate(byId('bestDay'), facts(events))
    expect(best.value).toBe(55)
    expect(best.tiers[0]?.earnedAt).toBe(start + 10 * 60_000)
  })

  it('counts areas, treating reviewing and adding words as one', () => {
    const events = [ev('review', 0), ev('word_added', 0), ev('reading', 1, 1, 't1'), ev('quiz', 2)]
    expect(evaluate(byId('allRounder'), facts(events)).value).toBe(3)
    expect(byId('allRounder').tiers[2]).toBe(AREA_COUNT)
  })
})

describe('summaries', () => {
  const events = [
    ...[0, 1, 2].map((d) => ev('review', d, 10)),
    ev('reading', 3, 5, 'text-1'),
    ...Array.from({ length: 8 }, (_, i) => ev('word_added', 4, 1, `w${i}`, i)),
  ]
  const list = evaluateAll(facts(events))

  it('lists earned levels newest first and filters them by date', () => {
    const earned = earnedTiers(list)
    expect(earned[0]).toMatchObject({ id: 'reading', level: 1, at: start + 3 * DAY })
    expect(earned.map((e) => e.id)).toEqual(['reading', 'streak'])
    expect(earnedSince(list, start + 3 * DAY - 1).map((e) => e.id)).toEqual(['reading'])
    expect(earnedSince(list, start + 10 * DAY)).toEqual([])
  })

  it('suggests the achievements closest to their next level', () => {
    const next = closestNext(list, 2)
    // 8 of 10 words added is the nearest goal.
    expect(next[0]?.id).toBe('wordsAdded')
    expect(next).toHaveLength(2)
    expect(next.every((a) => a.next !== undefined)).toBe(true)
  })
})
