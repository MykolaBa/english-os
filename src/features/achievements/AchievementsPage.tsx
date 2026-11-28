import { useEffect, useMemo, useState } from 'react'
import { Trophy } from 'lucide-react'
import { ButtonLink, EmptyState, PageHeader, Skeleton } from '@/components/ui'
import { useT } from '@/i18n'
import { useSettings } from '@/stores/settingsStore'
import {
  ACHIEVEMENT_GROUPS,
  TOTAL_TIERS,
  closestNext,
  earnedSince,
  earnedTiers,
  type AchievementId,
} from './achievements'
import { AchievementRow } from './components/AchievementRow'
import { NextUp } from './components/NextUp'
import { Spotlight } from './components/Spotlight'
import { useAchievements } from './hooks'
import styles from './Achievements.module.scss'

const NONE: number[] = []

export default function AchievementsPage() {
  const t = useT()
  const s = t.achievements
  const list = useAchievements()
  const update = useSettings((st) => st.update)
  // The previous visit, captured before this visit marks everything as seen.
  const [seenAt] = useState(() => useSettings.getState().achievementsSeenAt)
  useEffect(() => {
    update({ achievementsSeenAt: Date.now() })
  }, [update])

  const summary = useMemo(() => {
    if (!list) return undefined
    const earned = earnedTiers(list)
    const fresh = earnedSince(list, seenAt)
    const freshById = new Map<AchievementId, number[]>()
    for (const e of fresh) freshById.set(e.id, [...(freshById.get(e.id) ?? []), e.level])
    return { earned, fresh, freshById, next: closestNext(list, 3) }
  }, [list, seenAt])

  if (!list || !summary) {
    return (
      <>
        <PageHeader title={s.title} />
        <div className={styles.page}>
          <Skeleton height={160} />
          <Skeleton height={420} />
        </div>
      </>
    )
  }

  const started = list.some((a) => a.value > 0)
  return (
    <>
      <PageHeader title={s.title} description={s.subtitle(summary.earned.length, TOTAL_TIERS)} />
      {!started ? (
        <EmptyState
          icon={<Trophy />}
          headingAs="h2"
          title={s.emptyTitle}
          description={s.emptyText}
          action={<ButtonLink to="/review">{s.emptyAction}</ButtonLink>}
        />
      ) : (
        <div className={styles.page}>
          <div className={styles.top}>
            <Spotlight fresh={summary.fresh} latest={summary.earned[0]} />
            <NextUp items={summary.next} />
          </div>
          {ACHIEVEMENT_GROUPS.map((group) => (
            <section key={group} aria-labelledby={`achievements-${group}`}>
              <h2 id={`achievements-${group}`} className={styles.groupTitle}>
                {s.groups[group]}
              </h2>
              <ul className={styles.list}>
                {list
                  .filter((a) => a.group === group)
                  .map((a) => (
                    <li key={a.id}>
                      <AchievementRow achievement={a} fresh={summary.freshById.get(a.id) ?? NONE} />
                    </li>
                  ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </>
  )
}
