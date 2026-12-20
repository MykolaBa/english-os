import { db } from './db'
import { isRecord } from '@/lib/guards'

/**
 * Deletions, remembered so that sync can pass them on: without them, a word deleted on the
 * phone would come straight back from the computer. Kept in `meta` (synced with the data)
 * and capped, oldest dropped first.
 */
export const TOMBSTONE_TABLES = ['words', 'collections', 'library', 'writings'] as const
export type TombstoneTable = (typeof TOMBSTONE_TABLES)[number]

export interface Tombstone {
  table: TombstoneTable
  id: string
  /** When it was deleted (epoch ms). */
  at: number
}

export const TOMBSTONES_KEY = 'sync.deleted'
export const TOMBSTONES_MAX = 5000

const isTombstone = (v: unknown): v is Tombstone =>
  isRecord(v) &&
  typeof v.id === 'string' &&
  typeof v.at === 'number' &&
  (TOMBSTONE_TABLES as readonly unknown[]).includes(v.table)

/** Only well-formed entries survive (meta is untyped storage). */
export const parseTombstones = (value: unknown): Tombstone[] =>
  Array.isArray(value) ? value.filter(isTombstone) : []

export async function readTombstones(): Promise<Tombstone[]> {
  return parseTombstones((await db.meta.get(TOMBSTONES_KEY))?.value)
}

/**
 * Records deleted ids. Call it inside the deleting transaction (include `db.meta`), so a
 * deletion is never stored without its tombstone.
 */
export async function recordDeletion(
  table: TombstoneTable,
  ids: readonly string[],
  at = Date.now(),
): Promise<void> {
  if (ids.length === 0) return
  const fresh = ids.map((id) => ({ table, id, at }))
  const kept = (await readTombstones()).filter((t) => !(t.table === table && ids.includes(t.id)))
  await db.meta.put({ key: TOMBSTONES_KEY, value: [...kept, ...fresh].slice(-TOMBSTONES_MAX) })
}
