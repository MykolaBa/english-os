import { backupDataSchema, dataTables, readAllData } from '@/features/backup/backup'
import { db } from '@/lib/db/db'
import { SYNC_MARK_KEY } from '@/lib/db/syncMark'
import { useSyncStore, type SyncProblem } from '@/stores/syncStore'
import { applyMerged, stableStringify } from './apply'
import { forUpload } from './canonical'
import { mergeData, type SyncData } from './merge'

export const SYNC_ENDPOINT = '/api/sync'
/** Layout of the uploaded file; a device refuses to overwrite a newer one. */
export const SYNC_FORMAT = 1
const MAX_ATTEMPTS = 3

export type SyncResult = { ok: true; changedHere: boolean } | { ok: false; problem: SyncProblem }

type Fetch = typeof fetch

const EMPTY: SyncData = {
  words: [],
  collections: [],
  reviewLogs: [],
  activity: [],
  meta: [],
  lessonProgress: [],
  quizResults: [],
  readingProgress: [],
  interviewAnswers: [],
  writings: [],
  listeningProgress: [],
  library: [],
}

async function gzip(text: string): Promise<Uint8Array<ArrayBuffer>> {
  const stream = new Response(text).body!.pipeThrough(new CompressionStream('gzip'))
  return new Uint8Array(await new Response(stream).arrayBuffer())
}

async function gunzip(bytes: ArrayBuffer): Promise<string> {
  const stream = new Response(bytes).body!.pipeThrough(new DecompressionStream('gzip'))
  return new Response(stream).text()
}

async function sha256(text: string): Promise<string> {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

type Parsed = { ok: true; data: SyncData } | { ok: false; problem: SyncProblem }

/** The cloud copy is untrusted input: checked completely before it is merged. */
export function parseCloudCopy(text: string): Parsed {
  let json: unknown
  try {
    json = JSON.parse(text)
  } catch {
    return { ok: false, problem: 'failed' }
  }
  if (typeof json !== 'object' || json === null) return { ok: false, problem: 'failed' }
  const { app, format, data } = json as { app?: unknown; format?: unknown; data?: unknown }
  if (app !== 'englishos') return { ok: false, problem: 'failed' }
  if (typeof format !== 'number' || format > SYNC_FORMAT)
    return { ok: false, problem: 'appOutdated' }
  const parsed = backupDataSchema.safeParse(data)
  return parsed.success ? { ok: true, data: parsed.data } : { ok: false, problem: 'failed' }
}

const problemFor = (status: number): SyncProblem =>
  status === 401 ? 'wrongKey' : status === 503 ? 'notConfigured' : 'failed'

/**
 * One sync round: download the cloud copy (unless unchanged), merge it into this device's
 * database in a single transaction, then upload the result if the cloud copy differs.
 * A copy changed by another device in the meantime (412) means: start the round again.
 */
export async function syncOnce(key: string, fetchImpl: Fetch = fetch): Promise<SyncResult> {
  const auth = { Authorization: `Bearer ${key}` }
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const stored = useSyncStore.getState()
    const mark = (await db.meta.get(SYNC_MARK_KEY))?.value
    // The remembered ETag is only valid for this key and this very database.
    const trusted = stored.key === key && !!stored.dbMark && mark === stored.dbMark
    const known = trusted ? stored : { etag: null, cloudHash: null }

    let res: Response
    try {
      res = await fetchImpl(SYNC_ENDPOINT, {
        cache: 'no-store',
        headers: { ...auth, ...(known.etag ? { 'If-None-Match': known.etag } : {}) },
      })
    } catch {
      return { ok: false, problem: 'offline' }
    }

    // null: the copy is the one this device merged last time.
    let remote: SyncData | null
    let etag: string | null
    let cloudHash: string | null
    if (res.status === 304) {
      remote = null
      etag = known.etag
      cloudHash = known.cloudHash
    } else if (res.status === 204) {
      remote = EMPTY
      etag = null
      cloudHash = null
    } else if (res.ok) {
      const parsed = parseCloudCopy(await gunzip(await res.arrayBuffer()))
      if (!parsed.ok) return parsed
      remote = parsed.data
      etag = res.headers.get('etag')
      cloudHash = await sha256(stableStringify(forUpload(remote)))
    } else {
      return { ok: false, problem: problemFor(res.status) }
    }

    let changedHere = false
    let dbMark = typeof mark === 'string' ? mark : ''
    const merged = await db.transaction('rw', dataTables(), async () => {
      if (!dbMark) {
        dbMark = crypto.randomUUID()
        await db.meta.put({ key: SYNC_MARK_KEY, value: dbMark })
      }
      const local = await readAllData()
      if (remote === null) return local
      const result = mergeData(local, remote)
      changedHere = stableStringify(forUpload(result)) !== stableStringify(forUpload(local))
      if (changedHere) await applyMerged(local, result)
      return result
    })

    // Key order differs between parsed and merged objects: compare and hash a stable form.
    const text = stableStringify(forUpload(merged))
    const hash = await sha256(text)
    if (hash === cloudHash) {
      useSyncStore
        .getState()
        .set({ etag, cloudHash, dbMark, lastSyncAt: Date.now(), problem: null })
      return { ok: true, changedHere }
    }

    const body = await gzip(
      `{"app":"englishos","format":${SYNC_FORMAT},"exportedAt":${JSON.stringify(new Date().toISOString())},"data":${text}}`,
    )
    let put: Response
    try {
      put = await fetchImpl(SYNC_ENDPOINT, {
        method: 'PUT',
        cache: 'no-store',
        headers: {
          ...auth,
          'Content-Type': 'application/gzip',
          ...(etag ? { 'If-Match': etag } : {}),
        },
        body,
      })
    } catch {
      return { ok: false, problem: 'offline' }
    }
    if (put.status === 412) continue
    if (!put.ok) return { ok: false, problem: problemFor(put.status) }
    useSyncStore.getState().set({
      etag: put.headers.get('etag'),
      cloudHash: hash,
      lastSyncAt: Date.now(),
      problem: null,
    })
    return { ok: true, changedHere }
  }
  return { ok: false, problem: 'failed' }
}

let inFlight: Promise<SyncResult> | null = null

/** Runs a sync with the stored key; overlapping calls share one round (and one tab at a time). */
export function syncNow(): Promise<SyncResult> {
  const { key } = useSyncStore.getState()
  if (!key) return Promise.resolve({ ok: false, problem: 'wrongKey' })
  inFlight ??= (async () => {
    useSyncStore.getState().set({ running: true })
    try {
      const run = () => syncOnce(key)
      const result = navigator.locks
        ? await navigator.locks.request('englishos-sync', run)
        : await run()
      if (!result.ok && result.problem !== 'offline')
        useSyncStore.getState().set({ problem: result.problem })
      return result
    } catch {
      useSyncStore.getState().set({ problem: 'failed' })
      return { ok: false, problem: 'failed' } as const
    } finally {
      useSyncStore.getState().set({ running: false })
      inFlight = null
    }
  })()
  return inFlight
}
