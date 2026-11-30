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
import { LISTENING_EPISODES, LISTENING_TOPICS } from '@/content/listening'
import { useT } from '@/i18n'
import { filterGraded, levelsOf, topicsOf } from '@/lib/graded/graded'
import { useGradedFilter } from '@/lib/graded/useGradedFilter'
import { useListeningProgressMap } from './hooks'
import styles from './Listening.module.scss'

const LEVELS = levelsOf(LISTENING_EPISODES)
const TOPICS = topicsOf(LISTENING_EPISODES, LISTENING_TOPICS)
const NO_FILTER = { level: '', topic: '', todoOnly: false } as const

export default function ListeningPage() {
  const t = useT()
  const l = t.listening
  const progress = useListeningProgressMap()
  const [filter, setFilter] = useGradedFilter(TOPICS)
  const visible = filterGraded(
    LISTENING_EPISODES,
    filter,
    (id) => progress?.get(id)?.completedAt !== undefined,
  )

  return (
    <>
      <PageHeader title={l.title} description={l.subtitle} />
      <GradedFilters
        value={filter}
        onChange={setFilter}
        levels={LEVELS}
        topics={TOPICS}
        topicLabels={l.topics}
        shown={progress ? visible.length : undefined}
        total={LISTENING_EPISODES.length}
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
        <ul className={styles.list}>
          {visible.map((e) => {
            const p = progress.get(e.id)
            const done = p?.completedAt !== undefined
            return (
              <li key={e.id}>
                <Link to={`/listening/${e.id}`} className={styles.row}>
                  <span className={styles.rowMain}>
                    <span className={styles.rowMeta}>
                      <Badge tone="accent">{e.level}</Badge>
                      {l.meta(l.topics[e.topic], e.lines.length)}
                    </span>
                    <span className={styles.rowTitle} lang="en">
                      {e.title}
                    </span>
                    <span className={styles.rowText}>{e.summary}</span>
                  </span>
                  <span className={done ? styles.statusDone : styles.status}>
                    {done && <CircleCheck aria-hidden />}
                    {done ? l.done(p.bestScore ?? 0) : l.notDone}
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
