import { addDays, startOfDay, toDayKey, type DayKey } from '@/lib/date'
import type { Word } from '@/lib/db/types'

export interface QueueOptions {
  now: number
  /** How many brand-new words may still be introduced today. */
  newLimit: number
  collectionId?: string | null
  /** Which new words may be introduced (levels/topics from settings); all when omitted. */
  wanted?: (word: Word) => boolean
}

export const isDue = (w: Word, now: number) => w.srs.status !== 'new' && w.srs.dueAt <= now

/**
 * Today's session order:
 * 1. Due words — the ones you forget most come first, then the most overdue.
 * 2. Then up to `newLimit` new words (newest first, matching the dashboard).
 */
export function buildQueue(
  words: Word[],
  { now, newLimit, collectionId, wanted }: QueueOptions,
): Word[] {
  const pool = collectionId ? words.filter((w) => w.collectionIds.includes(collectionId)) : words
  const due = pool
    .filter((w) => isDue(w, now))
    .toSorted((a, b) => b.srs.lapses - a.srs.lapses || a.srs.dueAt - b.srs.dueAt)
  const fresh = pool
    .filter((w) => w.srs.status === 'new' && (!wanted || wanted(w)))
    .toSorted((a, b) => b.createdAt - a.createdAt)
    .slice(0, Math.max(0, newLimit))
  return [...due, ...fresh]
}

export interface ForecastDay {
  day: DayKey
  count: number
}

/** How many words become due on each of the next `days` days (today includes overdue). */
export function forecast(words: readonly Word[], now: number, days = 7): ForecastDay[] {
  const today = startOfDay(new Date(now))
  const result = Array.from({ length: days }, (_, i) => ({
    day: toDayKey(addDays(today, i)),
    count: 0,
  }))
  const index = new Map(result.map((d, i) => [d.day, i]))
  for (const w of words) {
    if (w.srs.status === 'new') continue
    const key = w.srs.dueAt <= now ? toDayKey(today) : toDayKey(w.srs.dueAt)
    const i = index.get(key)
    if (i !== undefined) result[i]!.count++
  }
  return result
}

/** ~8 s per known card, ~15 s per new one. */
export function estimateMinutes(due: number, fresh: number): number {
  return Math.max(1, Math.round((due * 8 + fresh * 15) / 60))
}

export const PRACTICE_ORDERS = ['weakest', 'recent', 'random'] as const
export type PracticeOrder = (typeof PRACTICE_ORDERS)[number]

export interface PracticeOptions {
  order: PracticeOrder
  /** Max words in the session; `null` = all of them. */
  limit: number | null
  collectionId?: string | null
  /** Injectable for tests. */
  random?: () => number
}

/** Words you have already met at least once — the only ones worth practising. */
export const isLearned = (w: Word) => w.srs.status !== 'new'

/** Share of wrong answers, with forgotten-after-learning words weighing extra. */
function weakness(w: Word): number {
  const answers = w.srs.correctCount + w.srs.incorrectCount
  const errorRate = answers === 0 ? 0 : w.srs.incorrectCount / answers
  return errorRate + w.srs.lapses * 0.25
}

function shuffle<T>(items: T[], random: () => number): T[] {
  const list = [...items]
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[list[i], list[j]] = [list[j]!, list[i]!]
  }
  return list
}

/**
 * Extra practice on learned words, independent of the schedule:
 * weakest = most mistakes first (ties: lowest ease), recent = last reviewed first, or random.
 */
export function buildPracticeQueue(
  words: Word[],
  { order, limit, collectionId, random = Math.random }: PracticeOptions,
): Word[] {
  const pool = words.filter(
    (w) => isLearned(w) && (!collectionId || w.collectionIds.includes(collectionId)),
  )
  const ordered =
    order === 'random'
      ? shuffle(pool, random)
      : order === 'recent'
        ? pool.toSorted((a, b) => (b.srs.lastReviewedAt ?? 0) - (a.srs.lastReviewedAt ?? 0))
        : pool.toSorted((a, b) => weakness(b) - weakness(a) || a.srs.ease - b.srs.ease)
  return limit === null ? ordered : ordered.slice(0, limit)
}
