/**
 * A random mark of this database for sync. The device remembers it next to the cloud
 * copy's ETag; if the database was restored from a backup or cleared by the browser, the
 * mark no longer matches, and the next sync merges the full copy instead of trusting
 * "nothing changed in the cloud". Device-only: never uploaded, removed on restore.
 */
export const SYNC_MARK_KEY = 'sync.dbMark'
