import { beforeEach, describe, expect, it } from 'vitest'
import { createSyncHandler, type SyncStorage } from '../../../api/sync.ts'
import { EMPTY_DRAFT } from '@/features/vocabulary/model'
import { addWord, deleteWord } from '@/features/vocabulary/wordsRepo'
import { db } from '@/lib/db/db'
import { useSyncStore } from '@/stores/syncStore'
import { syncOnce } from './syncEngine'

const KEY = 'test-key-0123456789abcdef'

/** The real endpoint over an in-memory store: devices talk to it through `fetch`. */
function cloud() {
  let body: Uint8Array<ArrayBuffer> | null = null
  let version = 0
  const storage: SyncStorage = {
    async read(ifNoneMatch) {
      if (!body) return { status: 'missing' }
      const etag = `"${version}"`
      return ifNoneMatch === etag ? { status: 'unchanged', etag } : { status: 'ok', etag, body }
    },
    async write(next, ifMatch) {
      if (ifMatch && ifMatch !== `"${version}"`) return 'conflict'
      body = next
      version++
      return { etag: `"${version}"` }
    },
  }
  const handler = createSyncHandler(storage, KEY)
  const fetchImpl = ((url: string, init?: RequestInit) =>
    handler(new Request(`https://app.test${url}`, init))) as typeof fetch
  return { fetchImpl, bump: () => version++ }
}

/** Switch to "another device": empty database, no sync memory. */
async function newDevice() {
  await Promise.all(db.tables.map((t) => t.clear()))
  useSyncStore.getState().disconnect()
  useSyncStore.getState().set({ key: KEY })
}

beforeEach(newDevice)

const terms = async () => (await db.words.toArray()).map((w) => w.term).toSorted()

describe('syncOnce', () => {
  it('brings words from one device to another and back', async () => {
    const { fetchImpl } = cloud()
    await addWord({ ...EMPTY_DRAFT, term: 'deploy', translation: 'деплоїти' })
    expect(await syncOnce(KEY, fetchImpl)).toEqual({ ok: true, changedHere: false })

    await newDevice()
    await addWord({ ...EMPTY_DRAFT, term: 'rollback', translation: 'відкат' })
    expect(await syncOnce(KEY, fetchImpl)).toEqual({ ok: true, changedHere: true })
    expect(await terms()).toEqual(['deploy', 'rollback'])
    // Activity (XP) from both devices, once each.
    expect(await db.activity.count()).toBe(2)

    // Nothing new: the copy isn't downloaded or uploaded again.
    expect(await syncOnce(KEY, fetchImpl)).toEqual({ ok: true, changedHere: false })
  })

  it('neither downloads nor uploads when nothing changed', async () => {
    const { fetchImpl } = cloud()
    await addWord({ ...EMPTY_DRAFT, term: 'deploy', translation: 'деплоїти' })
    await syncOnce(KEY, fetchImpl)
    await newDevice()
    await syncOnce(KEY, fetchImpl) // merges and uploads its own (empty) side once
    const calls: string[] = []
    const counting = (async (url: string, init?: RequestInit) => {
      const res = await fetchImpl(url, init)
      calls.push(`${init?.method ?? 'GET'} ${res.status}`)
      return res
    }) as typeof fetch
    await syncOnce(KEY, counting)
    await syncOnce(KEY, counting)
    expect(calls).toEqual(['GET 304', 'GET 304'])
  })

  it('passes deletions on', async () => {
    const { fetchImpl } = cloud()
    const w = await addWord({ ...EMPTY_DRAFT, term: 'deploy', translation: 'деплоїти' })
    await syncOnce(KEY, fetchImpl)
    await deleteWord(w.id)
    await syncOnce(KEY, fetchImpl)

    await newDevice()
    await syncOnce(KEY, fetchImpl)
    expect(await terms()).toEqual([])
  })

  it('starts again when another device changed the copy in between', async () => {
    const { fetchImpl, bump } = cloud()
    await addWord({ ...EMPTY_DRAFT, term: 'deploy', translation: 'деплоїти' })
    await syncOnce(KEY, fetchImpl)
    await addWord({ ...EMPTY_DRAFT, term: 'merge', translation: 'злиття' })
    let first = true
    const racing = (async (url: string, init?: RequestInit) => {
      if (init?.method === 'PUT' && first) {
        first = false
        bump() // someone else uploaded just now
      }
      return fetchImpl(url, init)
    }) as typeof fetch
    expect((await syncOnce(KEY, racing)).ok).toBe(true)
  })

  it('merges the full copy again when this database was cleared or restored', async () => {
    const { fetchImpl } = cloud()
    await addWord({ ...EMPTY_DRAFT, term: 'deploy', translation: 'деплоїти' })
    await syncOnce(KEY, fetchImpl)

    // The browser wiped IndexedDB, but the sync memory (localStorage) survived.
    await Promise.all(db.tables.map((t) => t.clear()))
    await addWord({ ...EMPTY_DRAFT, term: 'merge', translation: 'злиття' })
    await syncOnce(KEY, fetchImpl)
    expect(await terms()).toEqual(['deploy', 'merge'])

    await newDevice()
    await syncOnce(KEY, fetchImpl)
    expect(await terms()).toEqual(['deploy', 'merge'])
  })

  it('reports a wrong key and leaves the data alone', async () => {
    const { fetchImpl } = cloud()
    await addWord({ ...EMPTY_DRAFT, term: 'deploy', translation: 'деплоїти' })
    expect(await syncOnce('wrong-key-0123456789abcdef', fetchImpl)).toEqual({
      ok: false,
      problem: 'wrongKey',
    })
    expect(await terms()).toEqual(['deploy'])
  })
})
