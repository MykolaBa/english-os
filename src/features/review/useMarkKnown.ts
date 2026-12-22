import { useEffect, useState } from 'react'
import { useT } from '@/i18n'
import type { Word } from '@/lib/db/types'
import { toast } from '@/stores/toastStore'
import { markWordKnown } from './reviewRepo'

/** How long the next word has to be on the screen before a tap counts again. */
export const SETTLE_MS = 600

/**
 * "I know this" for the word on the screen. One tap marks one word: the button sleeps until
 * the next word has come (a slow phone may need a while) and has been there for a moment, or
 * a quick second tap would mark that one too.
 */
export function useMarkKnown(shown: Word | null, onKnown?: (updated: Word) => void) {
  const t = useT()
  const [markedId, setMarkedId] = useState<string | null>(null)
  const shownId = shown?.id

  useEffect(() => {
    if (markedId === null || markedId === shownId) return
    const timer = setTimeout(() => setMarkedId(null), SETTLE_MS)
    return () => clearTimeout(timer)
  }, [markedId, shownId])

  const markKnown = async () => {
    if (!shown) return
    setMarkedId(shown.id)
    try {
      const updated = await markWordKnown(shown.id)
      onKnown?.(updated)
      toast.info(t.review.session.knownDone(shown.term))
    } catch (err) {
      setMarkedId(null)
      toast.error(t.errors.title, String(err))
    }
  }

  return { marking: markedId !== null, markKnown }
}
