import { Card } from '@/components/ui'
import { useT } from '@/i18n'
import { formatDate } from '@/lib/date'
import type { EarnedTier } from '../achievements'
import { AchievementIcon } from './AchievementIcon'
import styles from '../Achievements.module.scss'

const SHOWN = 3

/**
 * The page's one bold moment: what was earned since the last visit, or else the latest
 * achievement. Renders nothing until the first level is earned.
 */
export function Spotlight({
  fresh,
  latest,
}: {
  fresh: EarnedTier[]
  latest: EarnedTier | undefined
}) {
  const t = useT()
  const s = t.achievements
  const shown = fresh.length > 0 ? fresh.slice(0, SHOWN) : latest ? [latest] : []
  if (shown.length === 0) return null
  return (
    <Card className={styles.spotlight}>
      <h2 className={styles.cardTitle}>{fresh.length > 0 ? s.newTitle : s.latestTitle}</h2>
      <ul className={styles.earnedList}>
        {shown.map((e) => (
          <li key={`${e.id}:${e.level}`} className={styles.earned}>
            <AchievementIcon id={e.id} earned large />
            <span className={styles.earnedText}>
              <span className={styles.earnedName}>{s.names[e.id]}</span>
              <span className={styles.rowText}>
                {s.earnedOn(e.level, formatDate(e.at, t.locale))}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </Card>
  )
}
