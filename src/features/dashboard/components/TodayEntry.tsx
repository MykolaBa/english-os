import { Check, Plus, Repeat } from 'lucide-react'
import { Button, ButtonLink, EntryGrammar, EntryHeadword, ProgressBar } from '@/components/ui'
import { useT } from '@/i18n'
import { cx } from '@/lib/cx'
import type { Word } from '@/lib/db/types'
import { useMarkKnown } from '@/features/review/useMarkKnown'
import styles from './TodayEntry.module.scss'

interface TodayEntryProps {
  word: Word | null
  dueCount: number
  newWords: number
  todayXp: number
  goal: number
}

/**
 * The dashboard opens with the thing this app is about: a word, set like a dictionary
 * entry. It is the next word worth your attention — the most overdue review, otherwise
 * the newest word you haven't started.
 */
export function TodayEntry({ word, dueCount, newWords, todayXp, goal }: TodayEntryProps) {
  const t = useT()
  const g = t.dashboard.goal
  const reached = todayXp >= goal
  const { marking, markKnown } = useMarkKnown(word)

  const meter = (
    <div className={cx(styles.meter, reached && styles.meterDone)}>
      <span className={styles.meterText}>{g.meter(todayXp, goal)}</span>
      <ProgressBar
        value={goal > 0 ? todayXp / goal : 0}
        label={g.meterLabel}
        size="sm"
        tone={reached ? 'success' : 'accent'}
      />
    </div>
  )

  if (!word) {
    return (
      <section className={styles.entry}>
        <div className={styles.top}>{meter}</div>
        <h2 className={styles.emptyTitle}>{g.emptyTitle}</h2>
        <p className={styles.emptyText}>{g.emptyText}</p>
        <div className={styles.actions}>
          <ButtonLink to="/vocabulary?add=1" variant="primary" size="lg" icon={<Plus />}>
            {g.addWords}
          </ButtonLink>
        </div>
      </section>
    )
  }

  const isNew = word.srs.status === 'new'
  const reason = reached ? g.reasonDone : isNew ? g.reasonNew : g.reasonDue
  const others = isNew ? newWords - 1 : dueCount - 1
  const href = `/vocabulary/${encodeURIComponent(word.id)}`

  return (
    <section className={styles.entry} aria-labelledby="today-headword">
      <div className={styles.top}>
        <p className={styles.reason}>{reason}</p>
        {meter}
      </div>

      {/* A new word is a new element, so the marker is drawn over it again. */}
      <EntryHeadword
        key={word.id}
        term={word.term}
        as="h2"
        id="today-headword"
        to={href}
        highlighted
        className={styles.headwordRow}
      />
      <EntryGrammar
        phonetic={word.phonetic}
        partOfSpeech={word.partOfSpeech}
        level={word.level}
        className={styles.grammar}
      />

      <p className={styles.sense} lang="uk">
        {word.translation}
      </p>
      {word.example && (
        <p className={styles.example} lang="en">
          {word.example}
        </p>
      )}

      <div className={styles.actions}>
        <ButtonLink to="/review" variant="primary" size="lg" icon={<Repeat />}>
          {isNew ? g.startLearning : g.startReview}
        </ButtonLink>
        <ButtonLink to={href} variant="ghost" size="lg">
          {g.openWord}
        </ButtonLink>
        {isNew && (
          <Button
            variant="ghost"
            size="lg"
            icon={<Check />}
            disabled={marking}
            onClick={() => void markKnown()}
          >
            {g.known}
          </Button>
        )}
        {others > 0 && (
          <span className={styles.queue}>{isNew ? g.moreNew(others) : g.moreDue(others)}</span>
        )}
      </div>
    </section>
  )
}
