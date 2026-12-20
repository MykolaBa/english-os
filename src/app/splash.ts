/**
 * Removes the launch screen (markup and CSS in index.html) once the app has painted and
 * the launch screen's one animation (the icon stretching into a marker under the headword)
 * has played out. With
 * reduced motion there is no animation, so it goes straight away.
 */
const HOLD_MS = 220
/** Never keep a ready app waiting longer than this for the animation. */
const MAX_WAIT_MS = 2000

export function dismissSplash() {
  const el = document.getElementById('splash')
  if (!el) return
  // The launch animations (not the 6-second safety fade on the splash itself).
  const running = (el.getAnimations?.({ subtree: true }) ?? []).filter(
    (a) => a instanceof CSSAnimation && a.animationName !== 'sp-fallback',
  )
  const played =
    running.length > 0
      ? Promise.race([
          Promise.all(running.map((a) => a.finished)).then(
            () => new Promise((r) => setTimeout(r, HOLD_MS)),
          ),
          new Promise((r) => setTimeout(r, MAX_WAIT_MS)),
        ])
      : Promise.resolve()
  void played
    .catch(() => {})
    .then(() => {
      el.classList.add('is-done')
      const remove = () => el.remove()
      el.addEventListener('transitionend', remove, { once: true })
      setTimeout(remove, 500) // in case the transition never runs
    })
}
