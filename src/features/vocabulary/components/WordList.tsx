import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui'
import { useT } from '@/i18n'
import type { Word } from '@/lib/db/types'
import { WordEntry } from './WordEntry'
import styles from '../Vocabulary.module.scss'

/** Rows rendered at first and per "show more": 2000 entries at once is slow on a phone. */
export const WORDS_PER_PAGE = 100

/**
 * The visible words, rendered a page at a time. The parent remounts it (with a `key`) when
 * the filters change, so a new search starts from the first page again — while live
 * updates (a word reviewed, a favourite toggled) keep the pages already shown.
 */
export function WordList({ words }: { words: readonly Word[] }) {
  const v = useT().vocabulary
  const [limit, setLimit] = useState(WORDS_PER_PAGE)
  const left = words.length - limit

  return (
    <>
      <ul className={styles.list}>
        {words.slice(0, limit).map((word) => (
          <WordEntry key={word.id} word={word} />
        ))}
      </ul>
      {left > 0 && (
        <div className={styles.more}>
          <Button
            variant="secondary"
            icon={<ChevronDown />}
            onClick={() => setLimit((n) => n + WORDS_PER_PAGE)}
          >
            {v.showMore(Math.min(WORDS_PER_PAGE, left), left)}
          </Button>
        </div>
      )}
    </>
  )
}
