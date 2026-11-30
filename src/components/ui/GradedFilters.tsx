import type { GradedFilter } from '@/lib/graded/graded'
import type { CefrLevel } from '@/lib/db/types'
import { useT } from '@/i18n'
import { Chip } from './Field'
import { Select } from './Select'
import styles from './GradedFilters.module.scss'

interface GradedFiltersProps<T extends string> {
  value: GradedFilter<T>
  onChange: (value: GradedFilter<T>) => void
  levels: readonly CefrLevel[]
  topics: readonly T[]
  topicLabels: Record<T, string>
  /** "Showing 3 of 12", announced politely when the list changes; hidden while loading. */
  shown: number | undefined
  total: number
}

/** Toolbar filters for graded content (reading texts, listening episodes). */
export function GradedFilters<T extends string>({
  value,
  onChange,
  levels,
  topics,
  topicLabels,
  shown,
  total,
}: GradedFiltersProps<T>) {
  const f = useT().filters
  return (
    <div className={styles.bar}>
      <div className={styles.controls}>
        <Select<CefrLevel | ''>
          variant="pill"
          aria-label={f.level}
          value={value.level}
          onChange={(level) => onChange({ ...value, level })}
          options={[
            { value: '', label: f.allLevels },
            ...levels.map((l) => ({ value: l, label: l })),
          ]}
        />
        <Select<T | ''>
          variant="pill"
          aria-label={f.topic}
          value={value.topic}
          onChange={(topic) => onChange({ ...value, topic })}
          options={[
            { value: '', label: f.allTopics },
            ...topics.map((t) => ({ value: t, label: topicLabels[t] })),
          ]}
        />
        <Chip
          selected={value.todoOnly}
          onClick={() => onChange({ ...value, todoOnly: !value.todoOnly })}
        >
          {f.todoOnly}
        </Chip>
      </div>
      <p className={styles.count} role="status">
        {shown !== undefined && f.shown(shown, total)}
      </p>
    </div>
  )
}
