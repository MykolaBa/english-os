import { Badge, Card, EntryGrammar, EntryHeadword } from '@/components/ui'
import { useT } from '@/i18n'
import type { Word } from '@/lib/db/types'
import { StatusBadge } from '../StatusBadge'
import styles from '../../Vocabulary.module.scss'

/** The dictionary entry itself: headword, IPA, translation, then where the word stands. */
export function WordHero({ word }: { word: Word }) {
  const d = useT().vocabulary.detail
  return (
    <Card padding="lg" className={styles.hero}>
      <EntryHeadword term={word.term} as="h1" />
      <EntryGrammar
        phonetic={word.phonetic}
        partOfSpeech={word.partOfSpeech}
        level={word.level}
        className={styles.heroGrammar}
      />
      <p className={styles.heroTranslation} lang="uk">
        {word.translation}
      </p>
      <div className={styles.heroBadges}>
        <StatusBadge status={word.srs.status} />
        {word.source === 'seed' && <Badge tone="info">{d.starter}</Badge>}
      </div>
    </Card>
  )
}
