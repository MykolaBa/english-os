import { Link } from 'react-router'
import { useT } from '@/i18n'
import { formatDue } from '@/lib/date'
import { useSettings } from '@/stores/settingsStore'
import { estimateMinutes } from '../queue'
import styles from '../Review.module.scss'

interface QueueHeadlineProps {
  /** Words due for review and new words in today's queue. */
  due: number
  fresh: number
  /** When the next word comes due, once the queue is empty. */
  nextDue: number | null
  now: number
}

/** What today's session holds, or when the next word comes back once you're caught up. */
export function QueueHeadline({ due, fresh, nextDue, now }: QueueHeadlineProps) {
  const t = useT()
  const o = t.review.overview
  const newLevels = useSettings((s) => s.newWordLevels)
  const newCollections = useSettings((s) => s.newWordCollections)

  if (due + fresh === 0) {
    return (
      <>
        <h2 className={styles.startHeadline}>{o.doneTitle}</h2>
        <p className={styles.startMeta}>
          {o.doneText(
            nextDue === null ? null : formatDue(nextDue, t.locale, t.common.justNow, now),
          )}
        </p>
      </>
    )
  }
  return (
    <>
      <h2 className={styles.startHeadline}>{o.headline(due, fresh)}</h2>
      <p className={styles.startMeta}>{o.estimate(estimateMinutes(due, fresh))}</p>
      {(newLevels.length > 0 || newCollections.length > 0) && (
        <p className={styles.startMeta}>
          {o.newFilter(newLevels.length > 0 ? newLevels.join(', ') : null, newCollections.length)}{' '}
          <Link to="/settings">{o.changeFilter}</Link>
        </p>
      )}
    </>
  )
}
