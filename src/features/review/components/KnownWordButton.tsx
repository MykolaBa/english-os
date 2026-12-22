import { Check } from 'lucide-react'
import { Button } from '@/components/ui'
import { useT } from '@/i18n'
import type { Word } from '@/lib/db/types'
import { useMarkKnown } from '../useMarkKnown'
import styles from '../Review.module.scss'

/** "I know this" for a word met for the first time: it counts as learned. */
export function KnownWordButton({ word, onKnown }: { word: Word; onKnown: (w: Word) => void }) {
  const t = useT()
  const { marking, markKnown } = useMarkKnown(word, onKnown)
  return (
    <div className={styles.knownRow}>
      <Button
        variant="ghost"
        size="sm"
        icon={<Check />}
        disabled={marking}
        onClick={() => void markKnown()}
      >
        {t.review.session.known}
      </Button>
    </div>
  )
}
