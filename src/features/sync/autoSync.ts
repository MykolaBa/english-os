import { getT } from '@/i18n'
import { isValidSyncKey, useSyncStore } from '@/stores/syncStore'
import { toast } from '@/stores/toastStore'

/**
 * Starts automatic sync: when the app opens, when it comes back to the screen or goes to
 * the background, when the device gets online, and every few minutes while it's open.
 * Light on purpose — the sync code (and zod) loads only when a round actually runs.
 */
const EVERY_MS = 10 * 60 * 1000
/** Coming back to the app more often than this doesn't start another round. */
const MIN_GAP_MS = 60 * 1000

let lastStart = 0

export function requestSync(force = false) {
  const { key, running } = useSyncStore.getState()
  if (!key || running || !navigator.onLine) return
  if (!force && Date.now() - lastStart < MIN_GAP_MS) return
  lastStart = Date.now()
  void import('./syncEngine').then((m) => m.syncNow())
}

/** A link from "Copy link for another device": /#sync=KEY. The key never reaches a server. */
function claimPairingLink(): boolean {
  const match = /^#sync=([A-Za-z0-9_-]+)$/.exec(window.location.hash)
  if (!match?.[1] || !isValidSyncKey(match[1])) return false
  history.replaceState(null, '', window.location.pathname + window.location.search)
  useSyncStore.getState().set({ key: match[1], etag: null, cloudHash: null, problem: null })
  const t = getT().sync
  toast.success(t.paired, t.pairedText)
  return true
}

export function startAutoSync() {
  claimPairingLink()
  setTimeout(() => requestSync(true), 2000)
  // The link may also be opened while the app is already running (no page load then).
  window.addEventListener('hashchange', () => claimPairingLink() && requestSync(true))
  window.addEventListener('online', () => requestSync(true))
  // Leaving the app uploads what was just learned; coming back picks up the other device.
  document.addEventListener('visibilitychange', () =>
    requestSync(document.visibilityState === 'hidden'),
  )
  setInterval(() => document.visibilityState === 'visible' && requestSync(true), EVERY_MS)
}
