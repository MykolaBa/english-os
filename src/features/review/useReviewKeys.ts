import { useEffect, useEffectEvent } from 'react'
import type { ReviewRating } from '@/lib/db/types'

const RATING_KEYS: Partial<Record<string, ReviewRating>> = {
  '1': 'again',
  '2': 'hard',
  '3': 'good',
  '4': 'easy',
}

interface ReviewKeys {
  /** The card is answered by typing: then only Escape works. */
  typing: boolean
  revealed: boolean
  canRate: boolean
  onReveal: () => void
  onRate: (rating: ReviewRating) => void
  onEnd: () => void
}

/**
 * Keyboard for a review card: Space/Enter reveals, 1–4 rate, Escape ends the session.
 * Ignored while focus is in a text field or a modifier key is held.
 */
export function useReviewKeys(keys: ReviewKeys) {
  // An effect event always sees the latest card, so the listener is added only once.
  const onKey = useEffectEvent((e: KeyboardEvent) => {
    if (e.target instanceof HTMLInputElement || e.metaKey || e.ctrlKey || e.altKey) return
    if (e.key === 'Escape') return keys.onEnd()
    if (keys.typing) return
    const rating = RATING_KEYS[e.key]
    if (!keys.revealed && (e.key === ' ' || e.key === 'Enter')) {
      e.preventDefault()
      keys.onReveal()
    } else if (keys.canRate && rating) {
      e.preventDefault()
      keys.onRate(rating)
    }
  })
  useEffect(() => {
    const handler = (e: KeyboardEvent) => onKey(e)
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])
}
