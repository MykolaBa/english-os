import { useState } from 'react'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui'
import { useT } from '@/i18n'
import type { Word } from '@/lib/db/types'
import { toast } from '@/stores/toastStore'
import { markWordKnown } from '../reviewRepo'
import styles from '../Review.module.scss'

/** "I already know this" for a word met for the first time: it counts as learned. */
export function KnownWordButton({ word, onKnown }: { word: Word; onKnown: (w: Word) => void }) {
  const t = useT()
  const [busy, setBusy] = useState(false)
  const mark = async () => {
    setBusy(true)
    try {
      onKnown(await markWordKnown(word.id))
      toast.info(t.review.session.knownDone(word.term))
    } catch (err) {
      toast.error(t.errors.title, String(err))
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className={styles.knownRow}>
      <Button
        variant="ghost"
        size="sm"
        icon={<Check />}
        disabled={busy}
        onClick={() => void mark()}
      >
        {t.review.session.known}
      </Button>
    </div>
  )
}
