import { Link } from 'react-router'
import { Card, ProgressBar } from '@/components/ui'
import { useT } from '@/i18n'
import type { AchievementProgress } from '../achievements'
import { AchievementIcon } from './AchievementIcon'
import styles from '../Achievements.module.scss'

/** The achievements nearest to their next level, each linking to where you earn it. */
export function NextUp({ items }: { items: AchievementProgress[] }) {
  const t = useT()
  const s = t.achievements
  return (
    <Card>
      <h2 className={styles.cardTitle}>{s.nextTitle}</h2>
      {items.length === 0 ? (
        <p className={styles.muted}>{s.allDone}</p>
      ) : (
        <>
          <p className={styles.muted}>{s.nextText}</p>
          <ul className={styles.nextList}>
            {items.map((a) => (
              <li key={a.id}>
                <Link to={a.to} className={styles.nextItem}>
                  <AchievementIcon id={a.id} earned={a.level > 0} />
                  <span className={styles.rowMain}>
                    <span className={styles.rowTitle}>{s.names[a.id]}</span>
                    <span className={styles.rowText}>
                      {a.next !== undefined && s.goals[a.id](a.next)}
                    </span>
                    <span className={styles.rowProgress}>
                      <ProgressBar
                        value={a.ratio}
                        size="sm"
                        label={s.progressLabel(s.names[a.id])}
                      />
                      <span className={styles.count}>
                        {a.next !== undefined && s.progress(a.value, a.next, t.locale)}
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </Card>
  )
}
