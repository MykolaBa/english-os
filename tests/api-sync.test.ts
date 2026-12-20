import { describe, expect, it } from 'vitest'
import { createSyncHandler, keyMatches, MAX_BYTES, type SyncStorage } from '../api/sync.ts'

/** In-memory stand-in for the Blob store, with the same ETag rules. */
function memoryStorage(): SyncStorage & { body: Uint8Array<ArrayBuffer> | null } {
  let version = 0
  const store = {
    body: null as Uint8Array<ArrayBuffer> | null,
    etag: () => `"v${version}"`,
    async read(ifNoneMatch: string | null) {
      if (!store.body) return { status: 'missing' } as const
      if (ifNoneMatch === store.etag()) return { status: 'unchanged', etag: store.etag() } as const
      return { status: 'ok', etag: store.etag(), body: store.body } as const
    },
    async write(body: Uint8Array<ArrayBuffer>, ifMatch: string | null) {
      if (ifMatch && ifMatch !== store.etag()) return 'conflict' as const
      store.body = body
      version++
      return { etag: store.etag() }
    },
  }
  return store
}

const SECRET = 'correct horse battery staple'
const call = (
  handler: ReturnType<typeof createSyncHandler>,
  init: RequestInit & { key?: string },
) =>
  handler(
    new Request('https://app.test/api/sync', {
      ...init,
      headers: {
        ...(init.key === undefined
          ? { authorization: `Bearer ${SECRET}` }
          : init.key
            ? { authorization: `Bearer ${init.key}` }
            : {}),
        ...(init.headers as Record<string, string>),
      },
    }),
  )

describe('sync endpoint', () => {
  it('refuses requests without the right key, and works only when configured', async () => {
    const handler = createSyncHandler(memoryStorage(), SECRET)
    expect((await call(handler, { method: 'GET', key: '' })).status).toBe(401)
    expect((await call(handler, { method: 'GET', key: 'wrong' })).status).toBe(401)
    expect(
      (await call(createSyncHandler(memoryStorage(), undefined), { method: 'GET' })).status,
    ).toBe(503)
    expect(keyMatches(`Bearer ${SECRET}`, SECRET)).toBe(true)
    expect(keyMatches(SECRET, SECRET)).toBe(false)
  })

  it('stores a copy and gives it back with its ETag', async () => {
    const handler = createSyncHandler(memoryStorage(), SECRET)
    expect((await call(handler, { method: 'GET' })).status).toBe(204)

    const put = await call(handler, { method: 'PUT', body: new Uint8Array([1, 2, 3]) })
    expect(put.status).toBe(200)
    const etag = put.headers.get('etag')
    expect(etag).toBeTruthy()

    const got = await call(handler, { method: 'GET' })
    expect(got.status).toBe(200)
    expect(new Uint8Array(await got.arrayBuffer())).toEqual(new Uint8Array([1, 2, 3]))
    expect(got.headers.get('cache-control')).toBe('no-store')

    // Unchanged since the device last looked: nothing to download.
    const again = await call(handler, { method: 'GET', headers: { 'if-none-match': etag! } })
    expect(again.status).toBe(304)
  })

  it('refuses to overwrite a copy the device has not merged yet', async () => {
    const handler = createSyncHandler(memoryStorage(), SECRET)
    const first = (await call(handler, { method: 'PUT', body: new Uint8Array([1]) })).headers.get(
      'etag',
    )!
    await call(handler, {
      method: 'PUT',
      body: new Uint8Array([2]),
      headers: { 'if-match': first },
    })
    const stale = await call(handler, {
      method: 'PUT',
      body: new Uint8Array([3]),
      headers: { 'if-match': first },
    })
    expect(stale.status).toBe(412)
  })

  it('rejects empty and oversized uploads and other methods', async () => {
    const handler = createSyncHandler(memoryStorage(), SECRET)
    expect((await call(handler, { method: 'PUT', body: new Uint8Array() })).status).toBe(400)
    expect(
      (await call(handler, { method: 'PUT', body: new Uint8Array(MAX_BYTES + 1) })).status,
    ).toBe(413)
    expect((await call(handler, { method: 'DELETE' })).status).toBe(405)
  })
})

describe('quoteEtag', () => {
  it('spells every ETag form the same way', async () => {
    const { quoteEtag } = await import('../api/sync.ts')
    for (const e of ['abc', '"abc"', 'W/"abc"']) expect(quoteEtag(e)).toBe('"abc"')
  })
})
