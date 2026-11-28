import { useT } from '@/i18n'
import { cx } from '@/lib/cx'
import type { AchievementProgress } from '../achievements'
import styles from '../Achievements.module.scss'

/** Three dots: filled for each earned level. `fresh` levels (new since the last visit) pop once. */
export function TierPips({
  achievement,
  fresh,
}: {
  achievement: AchievementProgress
  fresh: number[]
}) {
  const t = useT().achievements
  return (
    <span
      className={styles.pips}
      role="img"
      aria-label={t.levelsLabel(achievement.level, achievement.tiers.length)}
    >
      {achievement.tiers.map((tier, i) => (
        <span
          key={tier.target}
          className={cx(
            styles.pip,
            tier.earnedAt !== undefined && styles.pipOn,
            fresh.includes(i + 1) && styles.pipFresh,
          )}
        />
      ))}
    </span>
  )
}
