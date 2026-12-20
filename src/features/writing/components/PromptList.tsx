import { FilePlus } from 'lucide-react'
import { Badge, RowButton, RowList } from '@/components/ui'
import { WRITING_PROMPTS } from '@/content/writing'
import { useT } from '@/i18n'

/** Tasks to start from, plus a blank page. Each row starts a new piece. */
export function PromptList({ onStart }: { onStart: (promptId: string | null) => void }) {
  const w = useT().writing
  return (
    <RowList>
      <RowButton
        icon={<FilePlus />}
        title={w.freeWriting}
        text={w.freeWritingText}
        onClick={() => onStart(null)}
      />
      {WRITING_PROMPTS.map((p) => (
        <RowButton
          key={p.id}
          meta={
            <>
              <Badge tone="accent">{p.level}</Badge>
              <span>
                {w.kinds[p.kind]}, {w.range(p.minWords, p.maxWords)}
              </span>
            </>
          }
          lang="en"
          title={p.title}
          text={<span lang="uk">{p.task}</span>}
          onClick={() => onStart(p.id)}
        />
      ))}
    </RowList>
  )
}
