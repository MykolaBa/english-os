import { useMemo, useState } from 'react'
import { Layers, Plus, Sparkles } from 'lucide-react'
import { ButtonLink, Card, EmptyState, SelectField } from '@/components/ui'
import { useT } from '@/i18n'
import type { Word } from '@/lib/db/types'
import { useSettings, type ReviewMode } from '@/stores/settingsStore'
import { CollectionIcon } from '@/features/vocabulary/components/CollectionIcon'
import { useCollections } from '@/features/vocabulary/hooks'
import type { SessionKind } from '../session'
import { ModePicker } from './ModePicker'
import { PracticeCard } from './PracticeCard'
import { QueueHeadline } from './QueueHeadline'
import { ReviewForecast, ReviewStats } from './ReviewStats'
import { StartActions } from './StartActions'
import type { ReviewData } from '../hooks'
import { wantsNewWord } from '../newWords'
import { overviewStats } from '../overviewStats'
import { buildPracticeQueue, buildQueue } from '../queue'
import styles from '../Review.module.scss'

interface ReviewOverviewProps {
  data: ReviewData
  onStart: (queue: Word[], mode: ReviewMode, kind: SessionKind) => void
}

export function ReviewOverview({ data, onStart }: ReviewOverviewProps) {
  const o = useT().review.overview
  const newPerDay = useSettings((s) => s.newWordsPerDay)
  const newLevels = useSettings((s) => s.newWordLevels)
  const newCollections = useSettings((s) => s.newWordCollections)
  const mode = useSettings((s) => s.reviewMode)
  const update = useSettings((s) => s.update)
  const collections = useCollections()
  const [collectionId, setCollectionId] = useState<string | null>(null)
  const [extraNew, setExtraNew] = useState(0)
  // Captured once per visit; the overview doesn't need to tick.
  const [now] = useState(() => Date.now())

  // One pass over the words, redone only when they change (not on every option change).
  const stats = useMemo(() => overviewStats(data.words, data.todayLogs, now), [data, now])
  const newLeft = Math.max(0, newPerDay - stats.introducedToday)
  const queue = useMemo(
    () =>
      buildQueue(data.words, {
        now,
        newLimit: newLeft + extraNew,
        collectionId,
        wanted: (w) => wantsNewWord(w, { levels: newLevels, collectionIds: newCollections }),
      }),
    [data.words, now, newLeft, extraNew, collectionId, newLevels, newCollections],
  )

  // Default practice round for the caught-up state: the 20 weakest learned words.
  const practiceQueue = useMemo(
    () => buildPracticeQueue(data.words, { order: 'weakest', limit: 20, collectionId }),
    [data.words, collectionId],
  )

  const due = queue.filter((w) => w.srs.status !== 'new').length

  if (data.words.length === 0) {
    return (
      <Card padding="lg">
        <EmptyState
          icon={<Sparkles />}
          title={o.noWordsTitle}
          description={o.noWordsText}
          action={
            <ButtonLink to="/vocabulary?add=1" variant="primary" icon={<Plus />}>
              {o.addWords}
            </ButtonLink>
          }
        />
      </Card>
    )
  }

  return (
    <div className={styles.overview}>
      <section className={styles.startPanel}>
        <QueueHeadline due={due} fresh={queue.length - due} nextDue={stats.nextDue} now={now} />

        <div className={styles.startOptions}>
          <ModePicker value={mode} onChange={(reviewMode) => update({ reviewMode })} />
          <SelectField<string>
            label={o.collection}
            value={collectionId ?? ''}
            onChange={(id) => setCollectionId(id || null)}
            options={[
              { value: '', label: o.allWords, icon: <Layers /> },
              ...(collections ?? []).map((c) => ({
                value: c.id,
                label: c.name,
                icon: <CollectionIcon name={c.icon} />,
              })),
            ]}
          />
        </div>

        <StartActions
          queued={queue.length}
          practicable={practiceQueue.length}
          onStart={() => onStart(queue, mode, 'scheduled')}
          onPractice={() => onStart(practiceQueue, mode, 'practice')}
          onLearnMore={() => setExtraNew((n) => n + 5)}
        />
      </section>

      <PracticeCard
        words={data.words}
        collectionId={collectionId}
        onStart={(practiceQueue) => onStart(practiceQueue, mode, 'practice')}
      />

      <ReviewStats stats={stats} newPerDay={newPerDay} />
      <ReviewForecast days={stats.forecast} />
    </div>
  )
}
