import { useEffect } from 'react'
import { useSettings } from '@/stores/settingsStore'

/** The browser's own bars take the page background, read from the theme's tokens. */
function syncThemeColor() {
  const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()
  if (bg) document.querySelector('meta[name="theme-color"]')?.setAttribute('content', bg)
}

/**
 * Mirrors preferences onto <html>: `data-theme` for the CSS tokens and `lang` for
 * screen readers, hyphenation and the browser's built-in translation prompt.
 */
export function useDocumentSync() {
  const theme = useSettings((s) => s.theme)
  const language = useSettings((s) => s.uiLanguage)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    syncThemeColor()
    if (theme !== 'system') return
    // "System" also follows the device when it switches while the app is open.
    const media = window.matchMedia('(prefers-color-scheme: light)')
    media.addEventListener('change', syncThemeColor)
    return () => media.removeEventListener('change', syncThemeColor)
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])
}
