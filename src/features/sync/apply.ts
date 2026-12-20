import { db } from '@/lib/db/db'
import { activityKey, quizKey, reviewLogKey, type SyncData } from './merge'

/** JSON with object keys sorted, so equal records compare equal whatever their key order. */
export function stableStringify(value: unknown): string {
  return JSON.stringify(value, (_k, v: unknown) =>
    v && typeof v === 'object' && !Array.isArray(v)
      ? Object.fromEntries(Object.entries(v).toSorted(([a], [b]) => (a < b ? -1 : 1)))
      : v,
  )
}

/** Writes only what differs: changed or new rows are put, rows gone from `after` deleted. */
/** The two writes a keyed table needs (structural, so any Dexie table fits). */
interface KeyedTable<T> {
  bulkPut(items: T[]): Promise<unknown>
  bulkDelete(keys: string[]): Promise<unknown>
}
interface LogTable<T> {
  bulkAdd(items: T[]): Promise<unknown>
  bulkDelete(keys: number[]): Promise<unknown>
}

async function applyKeyed<T>(
  table: KeyedTable<NoInfer<T>>,
  before: readonly T[],
  after: readonly T[],
  key: (item: T) => string,
) {
  const old = new Map(before.map((r) => [key(r), stableStringify(r)]))
  const puts = after.filter((r) => old.get(key(r)) !== stableStringify(r))
  const keep = new Set(after.map(key))
  const gone = before.map(key).filter((k) => !keep.has(k))
  if (puts.length) await table.bulkPut(puts)
  if (gone.length) await table.bulkDelete(gone)
}

/** Logs: rows are matched by content (local ids differ per device); new ones get local ids. */
async function applyLog<T extends { id?: number }>(
  table: LogTable<NoInfer<T>>,
  before: readonly T[],
  after: readonly T[],
  key: (item: T) => string,
) {
  const have = new Set(before.map(key))
  const want = new Set(after.map(key))
  const added = after.filter((r) => !have.has(key(r))).map(({ id: _id, ...rest }) => rest as T)
  const gone = before.filter((r) => !want.has(key(r)) && r.id !== undefined).map((r) => r.id!)
  if (added.length) await table.bulkAdd(added)
  if (gone.length) await table.bulkDelete(gone)
}

/**
 * Brings the database from `local` to `merged`. Call it inside a transaction over all data
 * tables, right after reading `local`, so nothing changes in between.
 */
export async function applyMerged(local: SyncData, merged: SyncData): Promise<void> {
  await applyKeyed(db.words, local.words, merged.words, (w) => w.id)
  await applyKeyed(db.collections, local.collections, merged.collections, (c) => c.id)
  await applyLog(db.reviewLogs, local.reviewLogs, merged.reviewLogs, reviewLogKey)
  await applyLog(db.activity, local.activity, merged.activity, activityKey)
  await applyLog(db.quizResults, local.quizResults, merged.quizResults, quizKey)
  await applyKeyed(db.meta, local.meta, merged.meta, (m) => m.key)
  await applyKeyed(
    db.lessonProgress,
    local.lessonProgress,
    merged.lessonProgress,
    (p) => p.lessonId,
  )
  await applyKeyed(
    db.readingProgress,
    local.readingProgress,
    merged.readingProgress,
    (p) => p.textId,
  )
  await applyKeyed(
    db.listeningProgress,
    local.listeningProgress,
    merged.listeningProgress,
    (p) => p.episodeId,
  )
  await applyKeyed(
    db.interviewAnswers,
    local.interviewAnswers,
    merged.interviewAnswers,
    (a) => a.questionId,
  )
  await applyKeyed(db.writings, local.writings, merged.writings, (w) => w.id)
  await applyKeyed(db.library, local.library, merged.library, (i) => i.id)
}
