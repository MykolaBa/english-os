import type { Backup } from '@/features/backup/backup'
import { WRITING_VERSIONS_MAX } from '@/lib/db/limits'
import {
  TOMBSTONES_KEY,
  TOMBSTONES_MAX,
  parseTombstones,
  type Tombstone,
} from '@/lib/db/tombstones'
import { tieBreak } from './stable'
import type {
  ActivityEvent,
  InterviewAnswer,
  LessonProgress,
  LibraryItem,
  ListeningProgress,
  MetaEntry,
  QuizResult,
  ReadingProgress,
  ReviewLog,
  Word,
  Writing,
} from '@/lib/db/types'

/** Everything that syncs: the backup's learning data (deletions travel inside `meta`). */
export type SyncData = Backup['data']

/** Meta keys shared between devices; any other key (e.g. the last backup date) stays local. */
const SEED_VERSION = 'seed.vocabulary.version'
const SEED_IDS = 'seed.vocabulary.ids'

// ---------- Keys of append-only tables (their numeric ids differ on every device) ----------

export const reviewLogKey = (l: ReviewLog) => `${l.wordId}|${l.at}|${l.rating}|${l.mode}`
export const activityKey = (e: ActivityEvent) => `${e.type}|${e.at}|${e.subject}|${e.refId ?? ''}`
export const quizKey = (q: QuizResult) => `${q.at}|${q.config.seed}`

/** Union of two logs by key, without their local auto-increment ids, oldest first. */
function unionLog<T extends { id?: number; at: number }>(
  a: readonly T[],
  b: readonly T[],
  key: (item: T) => string,
): T[] {
  const byKey = new Map<string, T>()
  for (const item of [...a, ...b]) {
    const k = key(item)
    if (!byKey.has(k)) {
      const { id: _id, ...rest } = item
      byKey.set(k, rest as T)
    }
  }
  return [...byKey.values()].toSorted((x, y) => x.at - y.at)
}

// ---------- Records with a stable id ----------

const earliest = (a?: number, b?: number) =>
  a === undefined ? b : b === undefined ? a : Math.min(a, b)
const highest = (a?: number, b?: number) =>
  a === undefined ? b : b === undefined ? a : Math.max(a, b)

/** Keyed union: `combine` decides when both sides have the record. */
function mergeById<T>(
  a: readonly T[],
  b: readonly T[],
  id: (item: T) => string,
  combine: (x: T, y: T) => T,
): T[] {
  const out = new Map<string, T>()
  for (const item of a) out.set(id(item), item)
  for (const item of b) {
    const k = id(item)
    const mine = out.get(k)
    out.set(k, mine === undefined ? item : combine(mine, item))
  }
  return [...out.values()]
}

/** The side changed last; on a tie the same side on every device, so copies converge. */
const newer = <T extends { updatedAt: number }>(x: T, y: T) =>
  y.updatedAt > x.updatedAt ? y : y.updatedAt < x.updatedAt ? x : tieBreak(x, y)

/**
 * When a word was last changed by the learner. A starter word nobody touched counts as never
 * changed: a new device seeds its own copy "now", and that copy must not override an edit
 * (or a deletion) made earlier on another device.
 */
export const wordChangedAt = (w: Word) =>
  w.source === 'seed' && w.updatedAt === w.createdAt ? 0 : w.updatedAt

/**
 * Whose learning schedule to keep: the side reviewed last (then: with more reviews); never
 * reviewed anywhere: the earlier copy's; a full tie: the same pick on every device.
 */
function laterSchedule(x: Word, y: Word): Word['srs'] {
  const rank = (w: Word) => [w.srs.lastReviewedAt ?? 0, w.srs.reps, -w.createdAt]
  const a = rank(x)
  const b = rank(y)
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i]! > b[i]! ? x.srs : y.srs
  return tieBreak(x.srs, y.srs)
}

/**
 * A word: its details come from the side edited last; its learning progress (SRS) from the
 * side reviewed last, so a review on the phone and an edit on the computer both survive.
 */
export function mergeWord(x: Word, y: Word): Word {
  const xc = wordChangedAt(x)
  const yc = wordChangedAt(y)
  const base = yc > xc ? y : yc < xc ? x : tieBreak(x, y)
  const srs = laterSchedule(x, y)
  const createdAt = Math.min(x.createdAt, y.createdAt)
  // An untouched starter word stays "untouched" (updatedAt === createdAt) after merging.
  const updatedAt = wordChangedAt(base) === 0 ? createdAt : base.updatedAt
  return { ...base, srs, createdAt, updatedAt }
}

/** Progress rows: first-time dates keep the earliest, counts and best scores the highest. */
function mergeProgress<T extends { updatedAt: number; attempts: number; bestScore?: number }>(
  firsts: readonly (keyof T)[],
) {
  return (x: T, y: T): T => {
    const merged: T = { ...newer(x, y) }
    merged.attempts = Math.max(x.attempts, y.attempts)
    merged.bestScore = highest(x.bestScore, y.bestScore)
    for (const f of firsts) {
      ;(merged as Record<keyof T, unknown>)[f] = earliest(
        x[f] as number | undefined,
        y[f] as number | undefined,
      )
    }
    return merged
  }
}

const mergeLesson = mergeProgress<LessonProgress>(['completedAt'])
const mergeReading = mergeProgress<ReadingProgress>(['readAt'])
const mergeListening = mergeProgress<ListeningProgress>(['completedAt'])

function mergeInterview(x: InterviewAnswer, y: InterviewAnswer): InterviewAnswer {
  return {
    ...newer(x, y),
    answeredAt: earliest(x.answeredAt, y.answeredAt),
    confidentAt: earliest(x.confidentAt, y.confidentAt),
    createdAt: Math.min(x.createdAt, y.createdAt),
  }
}

/** Saved versions from both sides are kept (by time), up to the usual cap. */
function mergeWriting(x: Writing, y: Writing): Writing {
  const versions = new Map([...x.versions, ...y.versions].map((v) => [v.at, v]))
  return {
    ...newer(x, y),
    versions: [...versions.values()].toSorted((a, b) => a.at - b.at).slice(-WRITING_VERSIONS_MAX),
    completedAt: earliest(x.completedAt, y.completedAt),
    createdAt: Math.min(x.createdAt, y.createdAt),
  }
}

function mergeLibrary(x: LibraryItem, y: LibraryItem): LibraryItem {
  return {
    ...newer(x, y),
    readAt: earliest(x.readAt, y.readAt),
    createdAt: Math.min(x.createdAt, y.createdAt),
  }
}

// ---------- Deletions ----------

/** One tombstone per record, the latest deletion wins. */
export function mergeTombstones(a: readonly Tombstone[], b: readonly Tombstone[]): Tombstone[] {
  const out = new Map<string, Tombstone>()
  for (const t of [...a, ...b]) {
    const k = `${t.table}|${t.id}`
    const seen = out.get(k)
    if (!seen || t.at > seen.at) out.set(k, t)
  }
  return [...out.values()].toSorted((x, y) => x.at - y.at).slice(-TOMBSTONES_MAX)
}

/** A record deleted on one device stays deleted, unless it was changed after the deletion. */
function dropDeleted<T>(
  items: T[],
  deleted: ReadonlyMap<string, number>,
  id: (item: T) => string,
  changedAt: (item: T) => number,
): T[] {
  return items.filter((item) => {
    const at = deleted.get(id(item))
    return at === undefined || changedAt(item) > at
  })
}

// ---------- Meta ----------

const metaValue = (meta: readonly MetaEntry[], key: string) =>
  meta.find((m) => m.key === key)?.value

function mergeMeta(
  local: readonly MetaEntry[],
  remote: readonly MetaEntry[],
  deleted: Tombstone[],
) {
  const shared = new Set([SEED_VERSION, SEED_IDS, TOMBSTONES_KEY])
  const out = local.filter((m) => !shared.has(m.key))
  const num = (v: unknown) => (typeof v === 'number' ? v : 0)
  const ids = (v: unknown) => (Array.isArray(v) ? v.filter((x) => typeof x === 'string') : [])
  const version = Math.max(
    num(metaValue(local, SEED_VERSION)),
    num(metaValue(remote, SEED_VERSION)),
  )
  if (version > 0) out.push({ key: SEED_VERSION, value: version })
  const seedIds = new Set([...ids(metaValue(local, SEED_IDS)), ...ids(metaValue(remote, SEED_IDS))])
  if (seedIds.size > 0) out.push({ key: SEED_IDS, value: [...seedIds] })
  if (deleted.length > 0) out.push({ key: TOMBSTONES_KEY, value: deleted })
  return out
}

// ---------- The whole snapshot ----------

/**
 * Merges this device's data with the copy from the cloud. Pure and symmetric in what it
 * keeps (nothing learned on either side is lost); only device-local meta comes from `local`.
 */
export function mergeData(local: SyncData, remote: SyncData): SyncData {
  const deleted = mergeTombstones(
    parseTombstones(metaValue(local.meta, TOMBSTONES_KEY)),
    parseTombstones(metaValue(remote.meta, TOMBSTONES_KEY)),
  )
  const gone = (table: Tombstone['table']) =>
    new Map(deleted.filter((t) => t.table === table).map((t) => [t.id, t.at]))

  const words = dropDeleted(
    mergeById(local.words, remote.words, (w) => w.id, mergeWord),
    gone('words'),
    (w) => w.id,
    wordChangedAt,
  )
  const wordIds = new Set(words.map((w) => w.id))
  const collections = dropDeleted(
    mergeById(
      local.collections,
      remote.collections,
      (c) => c.id,
      // Each device seeds its own copy of a starter collection: keep the earliest.
      (x, y) => (y.createdAt < x.createdAt ? y : y.createdAt > x.createdAt ? x : tieBreak(x, y)),
    ),
    gone('collections'),
    (c) => c.id,
    (c) => c.createdAt,
  )
  const collectionIds = new Set(collections.map((c) => c.id))

  return {
    // A word never points at a collection that no longer exists.
    words: words.map((w) =>
      w.collectionIds.every((c) => collectionIds.has(c))
        ? w
        : { ...w, collectionIds: w.collectionIds.filter((c) => collectionIds.has(c)) },
    ),
    collections,
    // History of deleted words goes with them, as when deleting on one device.
    reviewLogs: unionLog(local.reviewLogs, remote.reviewLogs, reviewLogKey).filter((l) =>
      wordIds.has(l.wordId),
    ),
    activity: unionLog(local.activity, remote.activity, activityKey),
    quizResults: unionLog(local.quizResults, remote.quizResults, quizKey),
    meta: mergeMeta(local.meta, remote.meta, deleted),
    lessonProgress: mergeById(
      local.lessonProgress,
      remote.lessonProgress,
      (p) => p.lessonId,
      mergeLesson,
    ),
    readingProgress: mergeById(
      local.readingProgress,
      remote.readingProgress,
      (p) => p.textId,
      mergeReading,
    ),
    listeningProgress: mergeById(
      local.listeningProgress,
      remote.listeningProgress,
      (p) => p.episodeId,
      mergeListening,
    ),
    interviewAnswers: mergeById(
      local.interviewAnswers,
      remote.interviewAnswers,
      (a) => a.questionId,
      mergeInterview,
    ),
    writings: dropDeleted(
      mergeById(local.writings, remote.writings, (w) => w.id, mergeWriting),
      gone('writings'),
      (w) => w.id,
      (w) => w.updatedAt,
    ),
    library: dropDeleted(
      mergeById(local.library, remote.library, (i) => i.id, mergeLibrary),
      gone('library'),
      (i) => i.id,
      (i) => i.updatedAt,
    ),
  }
}
