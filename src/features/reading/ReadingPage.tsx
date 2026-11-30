import { CircleCheck, SearchX } from 'lucide-react'
import { Link } from 'react-router'
import {
  Badge,
  Button,
  Card,
  EmptyState,
  GradedFilters,
  PageHeader,
  Skeleton,
} from '@/components/ui'
import { READING_TEXTS, READING_TOPICS } from '@/content/reading'
import { useT } from '@/i18n'
import { filterGraded, levelsOf, topicsOf } from '@/lib/graded/graded'
import { useGradedFilter } from '@/lib/graded/useGradedFilter'
import { useReadingProgressMap } from './hooks'
import { readingMinutes } from './readingTime'
import styles from './Reading.module.scss'

const LEVELS = levelsOf(READING_TEXTS)
const TOPICS = topicsOf(READING_TEXTS, READING_TOPICS)
const NO_FILTER = { level: '', topic: '', todoOnly: false } as const

export default function ReadingPage() {
  const t = useT()
  const r = t.reading
  const progress = useReadingProgressMap()
  const [filter, setFilter] = useGradedFilter(TOPICS)
  const visible = filterGraded(
    READING_TEXTS,
    filter,
    (id) => progress?.get(id)?.readAt !== undefined,
  )

  return (
    <>
      <PageHeader title={r.title} description={r.subtitle} />
      <GradedFilters
        value={filter}
        onChange={setFilter}
        levels={LEVELS}
        topics={TOPICS}
        topicLabels={r.topics}
        shown={progress ? visible.length : undefined}
        total={READING_TEXTS.length}
      />
      {!progress ? (
        <Skeleton height={420} />
      ) : visible.length === 0 ? (
        <Card padding="lg">
          <EmptyState
            icon={<SearchX />}
            title={t.filters.noResultsTitle}
            description={t.filters.noResultsText}
            action={<Button onClick={() => setFilter(NO_FILTER)}>{t.filters.clear}</Button>}
          />
        </Card>
      ) : (
        <ul className={styles.texts}>
          {visible.map((text) => {
            const p = progress.get(text.id)
            const read = p?.readAt !== undefined
            return (
              <li key={text.id}>
                <Link to={`/reading/${text.id}`} className={styles.textRow}>
                  <div className={styles.textMain}>
                    <div className={styles.textMeta}>
                      <Badge tone="accent">{text.level}</Badge>
                      <span>{r.meta(r.topics[text.topic], readingMinutes(text))}</span>
                    </div>
                    <h2 className={styles.textTitle} lang="en">
                      {text.title}
                    </h2>
                    <p className={styles.textSummary}>{text.summary}</p>
                  </div>
                  <span className={read ? styles.textRead : styles.textUnread}>
                    {read && <CircleCheck aria-hidden />}
                    {read ? r.read(p.bestScore ?? 0) : r.notRead}
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </>
  )
}
