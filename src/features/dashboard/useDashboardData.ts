import { useLiveQuery } from 'dexie-react-hooks'
import { useNow } from '@/lib/useNow'
import { db } from '@/lib/db/db'
import { getLastBackupAt } from '@/features/backup/backupMeta'
import { countDue } from '@/features/review/dueCount'
import { groupFeed, type FeedItem } from '@/lib/activity/feed'
import type { Word } from '@/lib/db/types'
import { wantsNewWord, type NewWordFilter } from '@/features/review/newWords'
import { useSettings } from '@/stores/settingsStore'
import {
  getActiveDays,
  getActivitySince,
  getRecentActivity,
  sumXp,
} from '@/lib/activity/activityRepo'
import { computeCurrentStreak, computeLongestStreak } from '@/lib/activity/streak'
import { addDays, lastDays, startOfDay, toDayKey, type DayKey } from '@/lib/date'

export interface DayActivity {
  day: DayKey
  xp: number
}

export interface DashboardData {
  totalWords: number
  /** New words that match the new-word settings (levels, topics). */
  newWords: number
  /** The word the dashboard opens with: the most overdue review, else the newest unlearned word. */
  spotlight: Word | null
  masteredWords: number
  dueCount: number
  /** Answers given in review sessions today. */
  reviewedToday: number
  todayXp: number
  currentStreak: number
  longestStreak: number
  totalStudyDays: number
  week: DayActivity[]
  recent: FeedItem[]
  /** Non-null when a backup is overdue (progress exists, last backup missing or 14+ days old). */
  backupDue: { days: number | null } | null
}

async function findSpotlight(now: number, wanted: (w: Word) => boolean): Promise<Word | null> {
  const due = await db.words
    .where('srs.dueAt')
    .belowOrEqual(now)
    .filter((w) => w.srs.status !== 'new')
    .first()
  if (due) return due
  const fresh = await db.words
    .orderBy('createdAt')
    .reverse()
    .filter((w) => w.srs.status === 'new' && wanted(w))
    .first()
  return fresh ?? null
}

async function loadDashboard(now: number, filter: NewWordFilter): Promise<DashboardData> {
  const wanted = (w: Word) => wantsNewWord(w, filter)
  const weekStart = startOfDay(addDays(new Date(now), -6)).getTime()
  const todayStart = startOfDay(new Date(now)).getTime()

  const [totalWords, newWords, masteredWords, dueCount, weekEvents, activeDays, recent, spotlight] =
    await Promise.all([
      db.words.count(),
      db.words.where('srs.status').equals('new').filter(wanted).count(),
      db.words.where('srs.status').equals('mastered').count(),
      countDue(now),
      getActivitySince(weekStart),
      getActiveDays(),
      getRecentActivity(80),
      findSpotlight(now, wanted),
    ])
  const [lastBackupAt, reviewCount, reviewedToday] = await Promise.all([
    getLastBackupAt(),
    db.reviewLogs.count(),
    db.reviewLogs.where('at').aboveOrEqual(todayStart).count(),
  ])
  const backupDays = lastBackupAt === null ? null : Math.floor((now - lastBackupAt) / 86_400_000)
  const backupDue =
    reviewCount > 0 && (backupDays === null || backupDays >= 14) ? { days: backupDays } : null

  const xpByDay = new Map<DayKey, number>()
  for (const e of weekEvents) xpByDay.set(e.day, (xpByDay.get(e.day) ?? 0) + e.xp)
  const today = toDayKey(now)

  return {
    totalWords,
    newWords,
    spotlight,
    masteredWords,
    dueCount,
    reviewedToday,
    todayXp: sumXp(weekEvents.filter((e) => e.day === today)),
    currentStreak: computeCurrentStreak(activeDays),
    longestStreak: computeLongestStreak(activeDays),
    totalStudyDays: activeDays.length,
    week: lastDays(7, new Date(now)).map((day) => ({ day, xp: xpByDay.get(day) ?? 0 })),
    recent: groupFeed(recent, 6),
    backupDue,
  }
}

/** Live dashboard data: re-renders automatically when any underlying table changes. `undefined` while loading. */
export function useDashboardData(): DashboardData | undefined {
  const now = useNow()
  const levels = useSettings((s) => s.newWordLevels)
  const collectionIds = useSettings((s) => s.newWordCollections)
  return useLiveQuery(
    () => loadDashboard(now, { levels, collectionIds }),
    [now, levels, collectionIds],
  )
}
