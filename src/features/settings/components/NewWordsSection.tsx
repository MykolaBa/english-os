import { useLiveQuery } from 'dexie-react-hooks'
import { Sparkles, Target } from 'lucide-react'
import { useShallow } from 'zustand/react/shallow'
import { Button, Card, CardHeader, Chip } from '@/components/ui'
import { levelsBetween, wantsNewWord } from '@/features/review/newWords'
import { CollectionIcon } from '@/features/vocabulary/components/CollectionIcon'
import { useCollections } from '@/features/vocabulary/hooks'
import { useT } from '@/i18n'
import { db } from '@/lib/db/db'
import { CEFR_LEVELS, type CefrLevel } from '@/lib/db/types'
import { useSettings } from '@/stores/settingsStore'
import styles from '../Settings.module.scss'

/** Levels the starter vocabulary covers (C2 has no words to choose from). */
const LEVELS = CEFR_LEVELS.filter((l) => l !== 'C2')

const toggle = <T,>(list: readonly T[], item: T) =>
  list.includes(item) ? list.filter((x) => x !== item) : [...list, item]

/** Which new words review introduces: by level and by topic. */
export function NewWordsSection() {
  const n = useT().newWords
  const st = useSettings(
    useShallow((s) => ({
      levels: s.newWordLevels,
      collectionIds: s.newWordCollections,
      current: s.currentLevel,
      target: s.targetLevel,
      update: s.update,
    })),
  )
  const collections = useCollections()
  const available = useLiveQuery(
    () =>
      db.words
        .where('srs.status')
        .equals('new')
        .filter((w) => wantsNewWord(w, st))
        .count(),
    [st.levels, st.collectionIds],
  )
  const mine = levelsBetween(st.current, st.target)
  const setLevels = (newWordLevels: CefrLevel[]) =>
    // Every level chosen means the same as none: keep it "any".
    st.update({ newWordLevels: newWordLevels.length === LEVELS.length ? [] : newWordLevels })

  return (
    <Card>
      <CardHeader icon={<Sparkles />} title={n.title} description={n.description} />
      <div className={styles.fields}>
        <fieldset className={styles.fieldset}>
          <legend>{n.levels}</legend>
          <div className={styles.chips}>
            <Chip selected={st.levels.length === 0} onClick={() => setLevels([])}>
              {n.anyLevel}
            </Chip>
            {LEVELS.map((l) => (
              <Chip
                key={l}
                selected={st.levels.includes(l)}
                onClick={() => setLevels(toggle(st.levels, l))}
              >
                {l}
              </Chip>
            ))}
          </div>
          <Button
            size="sm"
            variant="ghost"
            flush="start"
            icon={<Target />}
            onClick={() => setLevels(mine)}
          >
            {n.matchMine(st.current, st.target)}
          </Button>
        </fieldset>

        <fieldset className={styles.fieldset}>
          <legend>{n.topics}</legend>
          <div className={styles.chipPicker}>
            <Chip
              selected={st.collectionIds.length === 0}
              onClick={() => st.update({ newWordCollections: [] })}
            >
              {n.anyTopic}
            </Chip>
            {(collections ?? []).map((c) => (
              <Chip
                key={c.id}
                selected={st.collectionIds.includes(c.id)}
                icon={<CollectionIcon name={c.icon} />}
                onClick={() => st.update({ newWordCollections: toggle(st.collectionIds, c.id) })}
              >
                {c.name}
              </Chip>
            ))}
          </div>
        </fieldset>

        {available !== undefined && (
          <p className={styles.hint} role="status">
            {available > 0 ? n.available(available) : n.none}
          </p>
        )}
      </div>
    </Card>
  )
}
