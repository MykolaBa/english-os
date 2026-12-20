/**
 * Removes the launch screen (markup and CSS in index.html) once the app has painted and
 * the launch screen's one animation, the headword being highlighted, has played out. With
 * reduced motion there is no animation, so it goes straight away.
 */
const HOLD_MS = 220
/** Never keep a ready app waiting longer than this for the animation. */
const MAX_WAIT_MS = 2000

export function dismissSplash() {
  const el = document.getElementById('splash')
  if (!el) return
  const sweep = el.querySelector('.sp-hl')?.getAnimations?.()[0]
  const played = sweep
    ? Promise.race([
        sweep.finished.then(() => new Promise((r) => setTimeout(r, HOLD_MS))),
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
