import { addDays, fromDayKey, toDayKey } from '@/lib/date'
import type { ActivityEvent, ActivityType } from '@/lib/db/types'

/**
 * Achievements are derived, never stored: every one is a formula over the activity log
 * (plus perfect quizzes from quiz history). Change a threshold here and past progress is
 * re-evaluated; delete the history and they disappear with it.
 */

export interface AchievementFacts {
  /** All activity, oldest first. */
  events: readonly ActivityEvent[]
  /** When each 100% quiz was finished, oldest first. */
  perfectQuizzes: readonly number[]
}

/** The metric reached `value` at `at`. Steps are oldest first and `value` never goes down. */
export interface Step {
  at: number
  value: number
}

export const ACHIEVEMENT_GROUPS = ['habit', 'words', 'practice', 'skills'] as const
export type AchievementGroup = (typeof ACHIEVEMENT_GROUPS)[number]

/** Learning areas for the all-rounder achievement (reviewing and adding words are one). */
const AREA_OF: Record<ActivityType, string> = {
  word_added: 'words',
  review: 'words',
  review_session: 'words',
  grammar_lesson: 'grammar',
  quiz: 'quiz',
  reading: 'reading',
  listening: 'listening',
  speaking: 'speaking',
  writing: 'writing',
  it_english: 'it',
}
export const AREA_COUNT = new Set(Object.values(AREA_OF)).size

// ---------- Metrics ----------

const ofType = (events: readonly ActivityEvent[], type: ActivityType) =>
  events.filter((e) => e.type === type)

/** One step per event: the 1st, 2nd, 3rd… */
const countSteps = (ats: readonly number[]): Step[] => ats.map((at, i) => ({ at, value: i + 1 }))

/** One step each time a new key appears (e.g. a different lesson). */
function distinctSteps<T>(
  items: readonly T[],
  keyOf: (item: T) => string,
  atOf: (item: T) => number,
) {
  const seen = new Set<string>()
  const steps: Step[] = []
  for (const item of items) {
    const key = keyOf(item)
    if (seen.has(key)) continue
    seen.add(key)
    steps.push({ at: atOf(item), value: seen.size })
  }
  return steps
}

const distinctRefs = (events: readonly ActivityEvent[], type: ActivityType) =>
  distinctSteps(
    ofType(events, type),
    (e) => e.refId ?? e.subject,
    (e) => e.at,
  )

function totalXpSteps(events: readonly ActivityEvent[]): Step[] {
  let total = 0
  const steps: Step[] = []
  for (const e of events) {
    if (e.xp <= 0) continue
    total += e.xp
    steps.push({ at: e.at, value: total })
  }
  return steps
}

/** The best day so far: a step whenever a day's running XP beats every earlier day. */
function bestDaySteps(events: readonly ActivityEvent[]): Step[] {
  const perDay = new Map<string, number>()
  let best = 0
  const steps: Step[] = []
  for (const e of events) {
    const xp = (perDay.get(e.day) ?? 0) + e.xp
    perDay.set(e.day, xp)
    if (xp > best) {
      best = xp
      steps.push({ at: e.at, value: best })
    }
  }
  return steps
}

/** The longest run of consecutive study days so far. */
function longestStreakSteps(events: readonly ActivityEvent[]): Step[] {
  let prev: string | undefined
  let run = 0
  let longest = 0
  const steps: Step[] = []
  for (const e of events) {
    if (e.day === prev) continue
    const next = prev !== undefined && toDayKey(addDays(fromDayKey(prev), 1)) === e.day
    run = next ? run + 1 : 1
    prev = e.day
    if (run > longest) {
      longest = run
      steps.push({ at: e.at, value: longest })
    }
  }
  return steps
}

// ---------- Definitions ----------

export interface AchievementDef {
  id: string
  group: AchievementGroup
  /** Three levels; each target is higher than the one before. */
  tiers: readonly [number, number, number]
  /** Where to go to make progress. */
  to: string
  metric: (facts: AchievementFacts) => Step[]
}

export const ACHIEVEMENTS = [
  {
    id: 'streak',
    group: 'habit',
    tiers: [3, 7, 30],
    to: '/planner',
    metric: (f) => longestStreakSteps(f.events),
  },
  {
    id: 'studyDays',
    group: 'habit',
    tiers: [7, 30, 100],
    to: '/planner',
    metric: (f) =>
      distinctSteps(
        f.events,
        (e) => e.day,
        (e) => e.at,
      ),
  },
  {
    id: 'xp',
    group: 'habit',
    tiers: [500, 2500, 10000],
    to: '/statistics',
    metric: (f) => totalXpSteps(f.events),
  },
  {
    id: 'bestDay',
    group: 'habit',
    tiers: [50, 100, 200],
    to: '/planner',
    metric: (f) => bestDaySteps(f.events),
  },
  {
    id: 'allRounder',
    group: 'habit',
    tiers: [3, 6, AREA_COUNT],
    to: '/planner',
    metric: (f) =>
      distinctSteps(
        f.events,
        (e) => AREA_OF[e.type],
        (e) => e.at,
      ),
  },
  {
    id: 'wordsAdded',
    group: 'words',
    tiers: [10, 50, 200],
    to: '/vocabulary',
    metric: (f) => countSteps(ofType(f.events, 'word_added').map((e) => e.at)),
  },
  {
    id: 'reviews',
    group: 'words',
    tiers: [100, 500, 2000],
    to: '/review',
    metric: (f) => countSteps(ofType(f.events, 'review').map((e) => e.at)),
  },
  {
    id: 'grammar',
    group: 'practice',
    tiers: [1, 5, 15],
    to: '/grammar',
    metric: (f) => distinctRefs(f.events, 'grammar_lesson'),
  },
  {
    id: 'quizzes',
    group: 'practice',
    tiers: [1, 10, 30],
    to: '/quizzes',
    metric: (f) => countSteps(ofType(f.events, 'quiz').map((e) => e.at)),
  },
  {
    id: 'perfectQuiz',
    group: 'practice',
    tiers: [1, 5, 15],
    to: '/quizzes',
    metric: (f) => countSteps(f.perfectQuizzes),
  },
  {
    id: 'itEnglish',
    group: 'practice',
    tiers: [5, 25, 75],
    to: '/it-english',
    metric: (f) => countSteps(ofType(f.events, 'it_english').map((e) => e.at)),
  },
  {
    id: 'reading',
    group: 'skills',
    tiers: [1, 5, 15],
    to: '/reading',
    metric: (f) => distinctRefs(f.events, 'reading'),
  },
  {
    id: 'listening',
    group: 'skills',
    tiers: [1, 3, 5],
    to: '/listening',
    metric: (f) => distinctRefs(f.events, 'listening'),
  },
  {
    id: 'speaking',
    group: 'skills',
    tiers: [5, 25, 100],
    to: '/speaking',
    metric: (f) => countSteps(ofType(f.events, 'speaking').map((e) => e.at)),
  },
  {
    id: 'writing',
    group: 'skills',
    tiers: [1, 5, 15],
    to: '/writing',
    metric: (f) => countSteps(ofType(f.events, 'writing').map((e) => e.at)),
  },
] as const satisfies readonly AchievementDef[]

export type AchievementId = (typeof ACHIEVEMENTS)[number]['id']
export const TIER_COUNT = 3
export const TOTAL_TIERS = ACHIEVEMENTS.length * TIER_COUNT

// ---------- Evaluation ----------

export interface Tier {
  target: number
  /** When it was earned; undefined while still ahead. */
  earnedAt?: number
}

export interface AchievementProgress {
  id: AchievementId
  group: AchievementGroup
  to: string
  value: number
  tiers: Tier[]
  /** Levels earned, 0–3. */
  level: number
  /** Target of the next level; undefined when all are earned. */
  next?: number
  /** Progress towards the next level, 0..1 (1 when complete). */
  ratio: number
}

export function evaluate(
  def: (typeof ACHIEVEMENTS)[number],
  facts: AchievementFacts,
): AchievementProgress {
  const steps = def.metric(facts)
  const value = steps.at(-1)?.value ?? 0
  const tiers = def.tiers.map((target) => ({
    target,
    earnedAt: steps.find((s) => s.value >= target)?.at,
  }))
  const level = tiers.filter((t) => t.earnedAt !== undefined).length
  const next = tiers[level]?.target
  return {
    id: def.id,
    group: def.group,
    to: def.to,
    value,
    tiers,
    level,
    next,
    ratio: next === undefined ? 1 : Math.min(1, value / next),
  }
}

export const evaluateAll = (facts: AchievementFacts): AchievementProgress[] =>
  ACHIEVEMENTS.map((def) => evaluate(def, facts))

export interface EarnedTier {
  id: AchievementId
  /** 1-based level. */
  level: number
  at: number
}

/** Every earned level, newest first. */
export function earnedTiers(list: readonly AchievementProgress[]): EarnedTier[] {
  return list
    .flatMap((a) =>
      a.tiers.flatMap((t, i) =>
        t.earnedAt === undefined ? [] : [{ id: a.id, level: i + 1, at: t.earnedAt }],
      ),
    )
    .toSorted((a, b) => b.at - a.at || b.level - a.level)
}

/** Levels earned after `since` (e.g. the last visit), newest first. */
export const earnedSince = (list: readonly AchievementProgress[], since: number) =>
  earnedTiers(list).filter((t) => t.at > since)

/** The unfinished achievements closest to their next level, those with progress first. */
export function closestNext(
  list: readonly AchievementProgress[],
  limit = 3,
): AchievementProgress[] {
  return list
    .filter((a) => a.next !== undefined)
    .toSorted((a, b) => b.ratio - a.ratio || (a.next ?? 0) - a.value - ((b.next ?? 0) - b.value))
    .slice(0, limit)
}
