import { memo } from 'react'
import { Link } from 'react-router'
import { EntryGrammar, SpeakButton } from '@/components/ui'
import type { Word } from '@/lib/db/types'
import { FavoriteButton } from './FavoriteButton'
import { StatusBadge } from './StatusBadge'
import styles from '../Vocabulary.module.scss'

/**
 * One dictionary entry in the list. The whole row is clickable via a "stretched link"
 * (the headword's ::after covers the row), while the speak/favorite buttons sit above it —
 * valid HTML, no nested interactive elements.
 *
 * Memoised: typing in the search re-renders the page, but rows re-render only when the
 * words are read again after a database change, not on every keystroke.
 */
export const WordEntry = memo(function WordEntry({ word }: { word: Word }) {
  return (
    <li className={styles.entry}>
      <div className={styles.entryMain}>
        <p className={styles.entryHead}>
          <Link
            to={`/vocabulary/${encodeURIComponent(word.id)}`}
            className={styles.headword}
            lang="en"
          >
            {word.term}
          </Link>
          <EntryGrammar phonetic={word.phonetic} partOfSpeech={word.partOfSpeech} size="sm" />
        </p>
        <p className={styles.translation} lang="uk">
          {word.translation}
        </p>
      </div>
      <div className={styles.entrySide}>
        {/* Every word starts as "new"; the badge only earns its place once learning begins. */}
        {word.srs.status !== 'new' && <StatusBadge status={word.srs.status} />}
        <EntryGrammar level={word.level} size="sm" />
        <div className={styles.entryActions}>
          <SpeakButton text={word.term} />
          <FavoriteButton word={word} />
        </div>
      </div>
    </li>
  )
})
