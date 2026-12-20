import {
  GradedFilters,
  GradedList,
  GradedRow,
  NoResults,
  PageHeader,
  Skeleton,
} from '@/components/ui'
import { LISTENING_EPISODES, LISTENING_TOPICS } from '@/content/listening'
import { useT } from '@/i18n'
import { filterGraded, levelsOf, NO_GRADED_FILTER, topicsOf } from '@/lib/graded/graded'
import { useGradedFilter } from '@/lib/graded/useGradedFilter'
import { useListeningProgressMap } from './hooks'

const LEVELS = levelsOf(LISTENING_EPISODES)
const TOPICS = topicsOf(LISTENING_EPISODES, LISTENING_TOPICS)

export default function ListeningPage() {
  const l = useT().listening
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
        <NoResults onClear={() => setFilter(NO_GRADED_FILTER)} />
      ) : (
        <GradedList>
          {visible.map((e) => {
            const p = progress.get(e.id)
            const done = p?.completedAt !== undefined
            return (
              <GradedRow
                key={e.id}
                to={`/listening/${e.id}`}
                level={e.level}
                meta={l.meta(l.topics[e.topic], e.lines.length)}
                title={e.title}
                summary={e.summary}
                done={done}
                status={done ? l.done(p.bestScore ?? 0) : l.notDone}
              />
            )
          })}
        </GradedList>
      )}
    </>
  )
}
