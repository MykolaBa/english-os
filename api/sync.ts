import { createHash, timingSafeEqual } from 'node:crypto'
import { BlobPreconditionFailedError, get, put } from '@vercel/blob'

/**
 * Cloud copy for syncing devices: one gzip file in a private Vercel Blob store. The server
 * never reads the data (devices merge it themselves); it only checks the sync key and
 * stores the bytes. ETags make writes conditional, so a device can't overwrite a copy it
 * hasn't merged yet.
 */

const PATH = 'englishos/sync.json.gz'
/** Request bodies above 4.5 MB are refused by the platform; stay below it. */
export const MAX_BYTES = 4 * 1024 * 1024

export type ReadResult =
  | { status: 'missing' }
  | { status: 'unchanged'; etag: string }
  | { status: 'ok'; etag: string; body: ConstructorParameters<typeof Response>[0] }

export interface SyncStorage {
  read(ifNoneMatch: string | null): Promise<ReadResult>
  /** `ifMatch` null: no copy was there when the device looked. */
  write(
    body: Uint8Array<ArrayBuffer>,
    ifMatch: string | null,
  ): Promise<{ etag: string } | 'conflict'>
}

/**
 * One ETag spelling everywhere: the Blob API returns it unquoted after an upload but quoted
 * when reading, and a device must be able to send back whichever it got.
 */
export const quoteEtag = (etag: string) => `"${etag.replace(/^W\//, '').replace(/^"+|"+$/g, '')}"`

const digest = (s: string) => createHash('sha256').update(s).digest()

/** Constant-time comparison of the presented key with the configured one. */
export function keyMatches(header: string | null, secret: string): boolean {
  const presented = header?.startsWith('Bearer ') ? header.slice(7) : ''
  return presented.length > 0 && timingSafeEqual(digest(presented), digest(secret))
}

const noStore = { 'Cache-Control': 'no-store' }
const status = (code: number) => new Response(null, { status: code, headers: noStore })

export function createSyncHandler(storage: SyncStorage, secret: string | undefined) {
  return async (req: Request): Promise<Response> => {
    if (!secret) return status(503)
    if (!keyMatches(req.headers.get('authorization'), secret)) return status(401)

    if (req.method === 'GET') {
      const result = await storage.read(req.headers.get('if-none-match'))
      if (result.status === 'missing') return status(204)
      if (result.status === 'unchanged')
        return new Response(null, { status: 304, headers: { ...noStore, ETag: result.etag } })
      return new Response(result.body, {
        headers: { ...noStore, ETag: result.etag, 'Content-Type': 'application/gzip' },
      })
    }

    if (req.method === 'PUT') {
      const declared = Number(req.headers.get('content-length') ?? 0)
      if (declared > MAX_BYTES) return status(413)
      const body = new Uint8Array(await req.arrayBuffer())
      if (body.byteLength === 0) return status(400)
      if (body.byteLength > MAX_BYTES) return status(413)
      const result = await storage.write(body, req.headers.get('if-match'))
      if (result === 'conflict') return status(412)
      return new Response(JSON.stringify({ etag: result.etag }), {
        headers: { ...noStore, ETag: result.etag, 'Content-Type': 'application/json' },
      })
    }

    return new Response(null, { status: 405, headers: { ...noStore, Allow: 'GET, PUT' } })
  }
}

/** The real store: private Vercel Blob, credentials come from the connected project. */
export const blobStorage: SyncStorage = {
  async read(ifNoneMatch) {
    const result = await get(PATH, {
      access: 'private',
      useCache: false,
      ...(ifNoneMatch ? { ifNoneMatch: quoteEtag(ifNoneMatch) } : {}),
    })
    if (!result) return { status: 'missing' }
    const etag = quoteEtag(result.blob.etag)
    if (result.statusCode === 304) return { status: 'unchanged', etag }
    return { status: 'ok', etag, body: result.stream }
  },
  async write(body, ifMatch) {
    try {
      const blob = await put(PATH, Buffer.from(body), {
        access: 'private',
        contentType: 'application/gzip',
        addRandomSuffix: false,
        ...(ifMatch ? { ifMatch } : { allowOverwrite: true }),
      })
      return { etag: quoteEtag(blob.etag) }
    } catch (err) {
      if (err instanceof BlobPreconditionFailedError) return 'conflict'
      throw err
    }
  },
}

const handler = createSyncHandler(blobStorage, process.env.SYNC_SECRET)

export const GET = handler
export const PUT = handler
