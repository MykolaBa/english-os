import { registerSW } from 'virtual:pwa-register'

/**
 * Keeps the installed app current. The service worker serves the saved version so the app
 * works offline; without this, an app that is only ever resumed (never fully closed, as
 * on a phone) would keep showing an old version. We look for a new version on start and
 * whenever the app comes back to the screen; when one is ready, the page reloads into it
 * (autoUpdate). All learning data is in IndexedDB, so the reload loses nothing saved.
 */
const CHECK_GAP_MS = 30 * 60 * 1000

export function keepAppUpdated() {
  if (!('serviceWorker' in navigator)) return
  registerSW({
    immediate: true,
    onRegisteredSW(_url, registration) {
      if (!registration) return
      let lastCheck = Date.now()
      const check = () => {
        if (!navigator.onLine || Date.now() - lastCheck < CHECK_GAP_MS) return
        lastCheck = Date.now()
        void registration.update().catch(() => {})
      }
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') check()
      })
      setInterval(check, CHECK_GAP_MS)
    },
  })
}
