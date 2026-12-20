import { Dumbbell, Play, Plus } from 'lucide-react'
import { Button } from '@/components/ui'
import { useT } from '@/i18n'
import styles from '../Review.module.scss'

interface StartActionsProps {
  /** Words in today's queue; none means you're caught up. */
  queued: number
  /** Learned words a practice round can use. */
  practicable: number
  onStart: () => void
  onPractice: () => void
  onLearnMore: () => void
}

/** Start today's session or, when caught up, practise or take on more new words. */
export function StartActions({
  queued,
  practicable,
  onStart,
  onPractice,
  onLearnMore,
}: StartActionsProps) {
  const t = useT().review
  return (
    <div className={styles.startActions}>
      {queued > 0 ? (
        <Button variant="primary" size="lg" icon={<Play />} onClick={onStart}>
          {t.overview.start}
        </Button>
      ) : (
        <>
          {/* Caught up: practising what you know comes first; new words are optional. */}
          {practicable > 0 && (
            <Button variant="primary" size="lg" icon={<Dumbbell />} onClick={onPractice}>
              {t.practice.title}
            </Button>
          )}
          <Button
            variant={practicable > 0 ? 'ghost' : 'primary'}
            size="lg"
            icon={<Plus />}
            onClick={onLearnMore}
          >
            {t.overview.learnMore}
          </Button>
        </>
      )}
    </div>
  )
}
