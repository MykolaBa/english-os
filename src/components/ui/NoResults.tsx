import { SearchX } from 'lucide-react'
import { useT } from '@/i18n'
import { Button } from './Button'
import { Card } from './Card'
import { EmptyState } from './EmptyState'

interface NoResultsProps {
  onClear: () => void
  /** Defaults to "Nothing matches"; a list can name what it holds ("No lessons match"). */
  title?: string
  /**
   * Defaults to the graded-list hint ("Try another level or topic…"). A list with other
   * filters, such as a search field, passes its own.
   */
  description?: string
}

/** The empty state of a filtered list: nothing matches, and one button clears the filters. */
export function NoResults({ onClear, title, description }: NoResultsProps) {
  const f = useT().filters
  return (
    <Card padding="lg">
      <EmptyState
        icon={<SearchX />}
        title={title ?? f.noResultsTitle}
        description={description ?? f.noResultsText}
        action={<Button onClick={onClear}>{f.clear}</Button>}
      />
    </Card>
  )
}
