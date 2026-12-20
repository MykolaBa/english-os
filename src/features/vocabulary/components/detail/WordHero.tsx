import { Pencil, Trash2 } from 'lucide-react'
import { Badge, Button, Card, EntryGrammar, EntryHeadword } from '@/components/ui'
import { useT } from '@/i18n'
import type { Word } from '@/lib/db/types'
import { FavoriteButton } from '../FavoriteButton'
import { StatusBadge } from '../StatusBadge'
import styles from '../../Vocabulary.module.scss'

interface WordHeroProps {
  word: Word
  onEdit: () => void
  onDelete: () => void
}

/** The dictionary entry itself: headword, IPA, translation, and what you can do with it. */
export function WordHero({ word, onEdit, onDelete }: WordHeroProps) {
  const t = useT()
  const d = t.vocabulary.detail
  return (
    <Card padding="lg" className={styles.hero}>
      <div className={styles.heroTop}>
        <div className={styles.heroBadges}>
          <StatusBadge status={word.srs.status} />
          {word.source === 'seed' && <Badge tone="info">{d.starter}</Badge>}
        </div>
        <div className={styles.heroActions}>
          <FavoriteButton word={word} />
          <Button size="sm" icon={<Pencil />} onClick={onEdit}>
            {t.common.edit}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconOnly
            icon={<Trash2 />}
            aria-label={t.common.delete}
            onClick={onDelete}
          />
        </div>
      </div>
      <EntryHeadword term={word.term} as="h1" className={styles.heroTerm} />
      <EntryGrammar
        phonetic={word.phonetic}
        partOfSpeech={word.partOfSpeech}
        level={word.level}
        className={styles.heroGrammar}
      />
      <p className={styles.heroTranslation} lang="uk">
        {word.translation}
      </p>
    </Card>
  )
}
