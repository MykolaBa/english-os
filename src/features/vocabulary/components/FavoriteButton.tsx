import { Star } from 'lucide-react'
import { Button } from '@/components/ui'
import { useT } from '@/i18n'
import { cx } from '@/lib/cx'
import type { Word } from '@/lib/db/types'
import { toggleFavorite } from '../wordsRepo'
import styles from '../Vocabulary.module.scss'

/**
 * The star on a word. Its label names what a press does ("Remove from favorites"), so it
 * isn't also an `aria-pressed` toggle: a toggle's label must stay the same in both states.
 */
export function FavoriteButton({ word }: { word: Word }) {
  const v = useT().vocabulary
  return (
    <Button
      variant="ghost"
      size="sm"
      iconOnly
      className={cx(styles.star, word.favorite && styles.starOn)}
      icon={<Star />}
      aria-label={word.favorite ? v.unfavorite : v.favorite}
      onClick={() => void toggleFavorite(word.id)}
    />
  )
}
