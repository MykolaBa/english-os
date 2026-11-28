import { memo } from 'react'
import { Link } from 'react-router'
import { Badge, ProgressBar } from '@/components/ui'
import { useT } from '@/i18n'
import { formatDate } from '@/lib/date'
import type { AchievementProgress } from '../achievements'
import { AchievementIcon } from './AchievementIcon'
import { TierPips } from './TierPips'
import styles from '../Achievements.module.scss'

interface Props {
  achievement: AchievementProgress
  /** Levels (1-based) earned since the last visit. */
  fresh: number[]
}

/** One achievement: what the next level asks for, how far along you are, and the levels earned. */
export const AchievementRow = memo(function AchievementRow({ achievement: a, fresh }: Props) {
  const t = useT()
  const s = t.achievements
  const name = s.names[a.id]
  const lastEarned = a.level > 0 ? a.tiers[a.level - 1]?.earnedAt : undefined
  const date = lastEarned === undefined ? undefined : formatDate(lastEarned, t.locale)

  return (
    <Link to={a.to} className={styles.row}>
      <AchievementIcon id={a.id} earned={a.level > 0} />
      <span className={styles.rowMain}>
        <span className={styles.rowHead}>
          <span className={styles.rowTitle}>{name}</span>
          {fresh.length > 0 && <Badge tone="accent">{s.isNew}</Badge>}
        </span>
        {a.next === undefined ? (
          <span className={styles.rowText}>{date && s.completeOn(date)}</span>
        ) : (
          <>
            <span className={styles.rowText}>{s.goals[a.id](a.next)}</span>
            <span className={styles.rowProgress}>
              <ProgressBar value={a.ratio} size="sm" label={s.progressLabel(name)} />
              <span className={styles.count}>{s.progress(a.value, a.next, t.locale)}</span>
            </span>
            {date && <span className={styles.rowDate}>{s.earnedOn(a.level, date)}</span>}
          </>
        )}
      </span>
      <TierPips achievement={a} fresh={fresh} />
    </Link>
  )
})
