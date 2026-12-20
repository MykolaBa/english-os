import {
  GradedFilters,
  GradedList,
  GradedRow,
  NoResults,
  PageHeader,
  Skeleton,
} from '@/components/ui'
import { READING_TEXTS, READING_TOPICS } from '@/content/reading'
import { useT } from '@/i18n'
import { filterGraded, levelsOf, NO_GRADED_FILTER, topicsOf } from '@/lib/graded/graded'
import { useGradedFilter } from '@/lib/graded/useGradedFilter'
import { useReadingProgressMap } from './hooks'
import { readingMinutes } from './readingTime'

const LEVELS = levelsOf(READING_TEXTS)
const TOPICS = topicsOf(READING_TEXTS, READING_TOPICS)

export default function ReadingPage() {
  const r = useT().reading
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
        <NoResults onClear={() => setFilter(NO_GRADED_FILTER)} />
      ) : (
        <GradedList>
          {visible.map((text) => {
            const p = progress.get(text.id)
            const read = p?.readAt !== undefined
            return (
              <GradedRow
                key={text.id}
                to={`/reading/${text.id}`}
                level={text.level}
                meta={r.meta(r.topics[text.topic], readingMinutes(text))}
                title={text.title}
                summary={text.summary}
                done={read}
                status={read ? r.read(p.bestScore ?? 0) : r.notRead}
              />
            )
          })}
        </GradedList>
      )}
    </>
  )
}
