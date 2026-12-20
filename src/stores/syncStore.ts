import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { isRecord } from '@/lib/guards'

/**
 * Sync state of this device. Kept apart from settings on purpose: settings go into backups
 * (and the synced copy), the sync key must not.
 */
export const SYNC_PROBLEMS = [
  'wrongKey',
  'notConfigured',
  'offline',
  'appOutdated',
  'failed',
] as const
export type SyncProblem = (typeof SYNC_PROBLEMS)[number]

interface SyncPersisted {
  /** The secret sync key; null when this device isn't connected. */
  key: string | null
  /** ETag of the cloud copy last merged here, so an unchanged copy isn't downloaded again. */
  etag: string | null
  /** Hash of the cloud copy's data as last seen or uploaded: no upload when nothing changed. */
  cloudHash: string | null
  lastSyncAt: number | null
  /** The database mark the ETag belongs to (see lib/db/syncMark). */
  dbMark: string | null
}

interface SyncState extends SyncPersisted {
  running: boolean
  problem: SyncProblem | null
  set: (patch: Partial<SyncPersisted & { running: boolean; problem: SyncProblem | null }>) => void
  disconnect: () => void
}

const EMPTY: SyncPersisted = {
  key: null,
  etag: null,
  cloudHash: null,
  lastSyncAt: null,
  dbMark: null,
}

const str = (v: unknown) => (typeof v === 'string' && v.length <= 200 ? v : null)

function sanitize(raw: unknown): SyncPersisted {
  if (!isRecord(raw)) return EMPTY
  return {
    key: str(raw.key),
    etag: str(raw.etag),
    cloudHash: str(raw.cloudHash),
    lastSyncAt: typeof raw.lastSyncAt === 'number' ? raw.lastSyncAt : null,
    dbMark: str(raw.dbMark),
  }
}

export const useSyncStore = create<SyncState>()(
  persist(
    (set) => ({
      ...EMPTY,
      running: false,
      problem: null,
      set: (patch) => set(patch),
      disconnect: () => set({ ...EMPTY, problem: null }),
    }),
    {
      name: 'englishos:sync',
      version: 1,
      partialize: ({ key, etag, cloudHash, lastSyncAt, dbMark }) => ({
        key,
        etag,
        cloudHash,
        lastSyncAt,
        dbMark,
      }),
      merge: (persisted, current) => ({ ...current, ...sanitize(persisted) }),
      migrate: (persisted) => sanitize(persisted),
    },
  ),
)

/** A key good enough to guard the copy: letters and digits, at least 20 of them. */
export const isValidSyncKey = (key: string) => /^[A-Za-z0-9_-]{20,200}$/.test(key)
