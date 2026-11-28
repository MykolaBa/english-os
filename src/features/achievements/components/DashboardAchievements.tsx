import { Trophy } from 'lucide-react'
import { Link } from 'react-router'
import { Card, CardHeader, ProgressBar } from '@/components/ui'
import { useT } from '@/i18n'
import { useSettings } from '@/stores/settingsStore'
import { closestNext, earnedSince } from '../achievements'
import { useAchievements } from '../hooks'
import { AchievementIcon } from './AchievementIcon'
import styles from '../Achievements.module.scss'

/**
 * A quiet line on the dashboard: a level earned since the last visit to the achievements
 * page, otherwise the closest next one. Lazy-loaded: it reads the whole activity log
 * (linear and cheap at a personal scale; switch to indexed counts if that ever grows huge).
 */
export default function DashboardAchievements() {
  const t = useT()
  const s = t.achievements
  const list = useAchievements()
  const seenAt = useSettings((st) => st.achievementsSeenAt)
  if (!list || !list.some((a) => a.value > 0)) return null

  const fresh = earnedSince(list, seenAt)[0]
  const next = closestNext(list, 1)[0]
  const focus = fresh ? list.find((a) => a.id === fresh.id) : next

  return (
    <Card>
      <CardHeader
        icon={<Trophy />}
        title={s.title}
        action={
          <Link to="/achievements" className={styles.cardLink}>
            {s.seeAll}
          </Link>
        }
      />
      {focus ? (
        <div className={styles.dashLine}>
          <AchievementIcon id={focus.id} earned={focus.level > 0} />
          <span className={styles.rowMain}>
            <span className={styles.rowTitle}>
              {fresh
                ? s.dashboardNew(s.names[fresh.id], fresh.level)
                : s.dashboardNext(s.names[focus.id])}
            </span>
            {!fresh && focus.next !== undefined && (
              <>
                <span className={styles.rowText}>{s.goals[focus.id](focus.next)}</span>
                <span className={styles.rowProgress}>
                  <ProgressBar
                    value={focus.ratio}
                    size="sm"
                    label={s.progressLabel(s.names[focus.id])}
                  />
                  <span className={styles.count}>
                    {s.progress(focus.value, focus.next, t.locale)}
                  </span>
                </span>
              </>
            )}
          </span>
        </div>
      ) : (
        <p className={styles.muted}>{s.allDone}</p>
      )}
    </Card>
  )
}
