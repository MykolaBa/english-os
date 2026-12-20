import { RowLink, RowList, RowStatus } from '@/components/ui'
import { useT } from '@/i18n'
import { formatRelative } from '@/lib/date'
import type { Writing } from '@/lib/db/types'
import { countWords } from '../analysis'
import { activitySubject } from '../titles'

/** The learner's own pieces, newest edit first. */
export function WritingList({ writings }: { writings: Writing[] }) {
  const t = useT()
  const w = t.writing
  return (
    <RowList>
      {writings.map((item) => {
        // Own title, task title, or the first words of an untitled text.
        const title = activitySubject(item) || null
        return (
          <RowLink
            key={item.id}
            to={`/writing/${item.id}`}
            lang={title ? 'en' : undefined}
            title={title ?? w.untitled}
            text={w.rowMeta(
              countWords(item.text),
              formatRelative(item.updatedAt, t.locale, t.common.justNow),
            )}
            aside={
              <RowStatus done={Boolean(item.completedAt)}>
                {item.completedAt ? w.done : w.inProgress}
              </RowStatus>
            }
          />
        )
      })}
    </RowList>
  )
}
