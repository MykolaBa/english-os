import { useEffect } from 'react'
import { useBlocker } from 'react-router'
import { useT } from '@/i18n'
import { ConfirmDialog } from './Dialog'

/**
 * Asks before leaving a round that would be lost (a quiz or exercises half done, a mock
 * interview): navigating to another page waits for "Leave" or "Keep going", and closing or
 * reloading the tab gets the browser's own warning. Render it while `active`.
 */
export function LeaveGuard({ active }: { active: boolean }) {
  const t = useT().leaveGuard
  // Only real moves away: a change of the query or hash on the same page is fine.
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      active && currentLocation.pathname !== nextLocation.pathname,
  )

  useEffect(() => {
    if (!active) return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [active])

  return (
    <ConfirmDialog
      open={blocker.state === 'blocked'}
      title={t.title}
      description={t.text}
      confirmLabel={t.leave}
      cancelLabel={t.stay}
      danger
      onConfirm={() => blocker.proceed?.()}
      onCancel={() => blocker.reset?.()}
    />
  )
}
