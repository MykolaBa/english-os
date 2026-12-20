import { useMemo } from 'react'
import {
  Badge,
  PageHeader,
  RowLink,
  RowList,
  Section,
  SectionGrid,
  Skeleton,
} from '@/components/ui'
import { SHADOWING_SETS, SPEAKING_TASKS } from '@/content/speaking'
import { useT } from '@/i18n'
import { useRecordings } from './hooks'
import { isRecordingSupported } from './recorder'
import { MicProblem } from './components/MicProblem'
import styles from './Speaking.module.scss'

const ALL_IDS = [
  ...SHADOWING_SETS.flatMap((set) => set.sentences.map((x) => x.id)),
  ...SPEAKING_TASKS.map((task) => task.id),
]

export default function SpeakingPage() {
  const s = useT().speaking
  const takes = useRecordings(ALL_IDS)
  // A sentence "sounds good" when its newest take was rated so.
  const goodBySet = useMemo(() => {
    const counts = new Map<string, number>()
    for (const set of SHADOWING_SETS) {
      const good = set.sentences.filter((x) => takes?.get(x.id)?.[0]?.rating === 'good').length
      counts.set(set.id, good)
    }
    return counts
  }, [takes])

  return (
    <>
      <PageHeader title={s.title} description={s.subtitle} />
      {!isRecordingSupported() && <MicProblem status="unsupported" />}
      {!takes ? (
        <Skeleton height={420} />
      ) : (
        <SectionGrid>
          <Section title={s.shadowingTitle} description={s.shadowingText}>
            <RowList>
              {SHADOWING_SETS.map((set) => (
                <RowLink
                  key={set.id}
                  to={`/speaking/shadow/${set.id}`}
                  lang="en"
                  title={set.title}
                  text={s.setProgress(goodBySet.get(set.id) ?? 0, set.sentences.length)}
                />
              ))}
            </RowList>
          </Section>
          <Section title={s.tasksTitle} description={s.tasksText}>
            <RowList>
              {SPEAKING_TASKS.map((task) => (
                <RowLink
                  key={task.id}
                  to={`/speaking/task/${task.id}`}
                  meta={
                    <>
                      <Badge tone="accent">{task.level}</Badge>
                      <span>
                        {s.taskMeta(s.minutes(task.seconds), takes.get(task.id)?.length ?? 0)}
                      </span>
                    </>
                  }
                  lang="en"
                  title={task.title}
                />
              ))}
            </RowList>
          </Section>
        </SectionGrid>
      )}
      <p className={styles.privacy}>{s.privacy}</p>
    </>
  )
}
