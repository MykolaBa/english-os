import { useT } from '@/i18n'
import type { Word } from '@/lib/db/types'
import styles from '../Review.module.scss'

/** The Ukrainian side of a card: the translation to recall the English word from. */
export function TranslationPrompt({ word }: { word: Word }) {
  const t = useT()
  return (
    <div className={styles.promptBlock}>
      <p className={styles.prompt} lang="uk">
        {word.translation}
      </p>
      {word.partOfSpeech && <p className={styles.promptPos}>{t.partOfSpeech[word.partOfSpeech]}</p>}
    </div>
  )
}
