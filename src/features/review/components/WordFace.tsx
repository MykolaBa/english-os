import { EntryGrammar, EntryHeadword } from '@/components/ui'
import type { Word } from '@/lib/db/types'
import styles from '../Review.module.scss'

/** The English side of a card, set like a dictionary entry. */
export function Headword({ word }: { word: Word }) {
  return (
    <div className={styles.headwordBlock}>
      <EntryHeadword term={word.term} />
      <EntryGrammar phonetic={word.phonetic} partOfSpeech={word.partOfSpeech} />
    </div>
  )
}

/** Everything else about the word: shown once the answer is revealed. */
export function WordDetails({
  word,
  showTranslations,
  hideTranslation,
}: {
  word: Word
  showTranslations: boolean
  hideTranslation?: boolean
}) {
  return (
    <div className={styles.details}>
      {!hideTranslation && (
        <p className={styles.sense} lang="uk">
          {word.translation}
        </p>
      )}
      {word.definition && (
        <p className={styles.definition} lang="en">
          {word.definition}
        </p>
      )}
      {word.example && (
        <div className={styles.example}>
          <p lang="en">{word.example}</p>
          {showTranslations && word.exampleTranslation && (
            <p className={styles.exampleTranslation} lang="uk">
              {word.exampleTranslation}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
