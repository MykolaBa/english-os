// Apply the saved theme and language before first paint, to avoid a flash of the wrong
// theme. Values come from localStorage, so only known ones are applied.
try {
  var saved = JSON.parse(localStorage.getItem('englishos:settings') || '{}').state || {}
  if (['dark', 'light', 'system'].indexOf(saved.theme) !== -1)
    document.documentElement.dataset.theme = saved.theme
  if (['en', 'uk'].indexOf(saved.uiLanguage) !== -1)
    document.documentElement.lang = saved.uiLanguage
} catch {
  // Storage blocked or corrupt: the app falls back to the default theme.
}

// An installed app on Android already opens with the system splash (the icon on the
// manifest's background colour). Showing our own launch screen after it would be a second
// splash in a row, so it is skipped there.
try {
  var standalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches
  if (standalone && /Android/i.test(navigator.userAgent))
    document.documentElement.classList.add('no-splash')
} catch {
  // matchMedia unavailable: keep the launch screen.
}
