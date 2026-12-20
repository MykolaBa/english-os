import { SYNC_MARK_KEY } from '@/lib/db/syncMark'
import { activityKey, quizKey, reviewLogKey, type SyncData } from './merge'

const by =
  <T>(key: (item: T) => string) =>
  (a: T, b: T) =>
    key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0

const noId = <T extends { id?: number }>(items: readonly T[]): T[] =>
  items.map(({ id: _id, ...rest }) => rest as T)

/**
 * The same data always serialises to the same text: every table in key order, local
 * auto-increment ids removed. Lets two snapshots be compared by a hash.
 */
export function canonical(data: SyncData): SyncData {
  return {
    words: data.words.toSorted(by((w) => w.id)),
    collections: data.collections.toSorted(by((c) => c.id)),
    reviewLogs: noId(data.reviewLogs).toSorted(by(reviewLogKey)),
    activity: noId(data.activity).toSorted(by(activityKey)),
    meta: data.meta.toSorted(by((m) => m.key)),
    lessonProgress: data.lessonProgress.toSorted(by((p) => p.lessonId)),
    quizResults: noId(data.quizResults).toSorted(by(quizKey)),
    readingProgress: data.readingProgress.toSorted(by((p) => p.textId)),
    interviewAnswers: data.interviewAnswers.toSorted(by((a) => a.questionId)),
    writings: data.writings.toSorted(by((w) => w.id)),
    listeningProgress: data.listeningProgress.toSorted(by((p) => p.episodeId)),
    library: data.library.toSorted(by((i) => i.id)),
  }
}

/** Meta keys that describe this device only; they never leave it. */
const LOCAL_META = new Set(['backup.lastAt', SYNC_MARK_KEY])

/** What a device uploads: canonical data without device-only meta. */
export const forUpload = (data: SyncData): SyncData => {
  const c = canonical(data)
  return { ...c, meta: c.meta.filter((m) => !LOCAL_META.has(m.key)) }
}
