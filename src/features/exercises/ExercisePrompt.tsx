import { useT } from '@/i18n'
import type { Exercise } from '@/lib/exercises/types'
import { ListenButtons } from './ListenButtons'
import styles from './Exercises.module.scss'

/** Everything above the answer: the task, Listen buttons, the prompt and its translation. */
export function ExercisePrompt({ exercise }: { exercise: Exercise }) {
  const t = useT().exercises
  return (
    <>
      <p className={styles.task}>
        {exercise.type === 'transform' ? exercise.instruction : t.types[exercise.type]}
      </p>
      {exercise.audio && <ListenButtons key={`${exercise.id}:audio`} text={exercise.audio} />}
      {exercise.type !== 'order' && (
        <p className={styles.prompt} lang={exercise.promptLang ?? 'en'}>
          {exercise.prompt}
        </p>
      )}
      {(exercise.type === 'order' || exercise.type === 'gap') && exercise.translation && (
        <p className={styles.translation} lang="uk">
          {exercise.translation}
        </p>
      )}
    </>
  )
}
