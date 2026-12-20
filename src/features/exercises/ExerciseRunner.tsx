import { useEffect, useReducer, useRef, type FormEvent } from 'react'
import { Button, LeaveGuard, ProgressBar } from '@/components/ui'
import { useT } from '@/i18n'
import type { AttemptResult } from '@/lib/exercises/check'
import type { Exercise } from '@/lib/exercises/types'
import { ExerciseFeedback } from './ExerciseFeedback'
import { ChoiceInput, OrderInput, TextAnswer } from './ExerciseInputs'
import { ExercisePrompt } from './ExercisePrompt'
import { ExerciseResult } from './ExerciseResult'
import {
  hasAnswer,
  responseOf,
  roundInProgress,
  roundReducer,
  roundResult,
  startRound,
} from './round'
import styles from './Exercises.module.scss'

interface ExerciseRunnerProps {
  exercises: readonly Exercise[]
  /** Score that completes a lesson; omit for quizzes (no pass/fail message). */
  passScore?: number
  /** Called once when the last exercise is answered (save progress, XP…). */
  onComplete: (result: AttemptResult) => void
  onClose: () => void
}

/** Plays a list of exercises one by one: answer → check → explanation → next → result. */
export function ExerciseRunner({ exercises, passScore, onComplete, onClose }: ExerciseRunnerProps) {
  const t = useT().exercises
  const [round, dispatch] = useReducer(roundReducer, undefined, startRound)
  const { index, checked } = round
  const formRef = useRef<HTMLFormElement>(null)

  // After checking, move focus to "Continue" so Enter / Space keeps the flow going
  // (a clicked option becomes disabled and would otherwise drop focus to <body>).
  useEffect(() => {
    if (checked) formRef.current?.querySelector<HTMLButtonElement>('button[type="submit"]')?.focus()
  }, [checked])

  if (round.result) {
    return (
      <ExerciseResult
        result={round.result}
        exercises={exercises}
        passScore={passScore}
        onRetry={() => dispatch({ type: 'retry' })}
        onClose={onClose}
      />
    )
  }
  const exercise = exercises[index]
  if (!exercise) return null

  const response = responseOf(exercise, round)
  const isLast = index === exercises.length - 1

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (checked) {
      dispatch({ type: 'next', total: exercises.length })
      if (isLast) onComplete(roundResult(round, exercises.length))
    } else if (hasAnswer(response)) {
      dispatch({ type: 'check', exercise, response })
    }
  }

  return (
    <form ref={formRef} className={styles.runner} onSubmit={submit} aria-label={t.label}>
      <LeaveGuard active={roundInProgress(round)} />
      <div className={styles.runnerHeader}>
        <ProgressBar value={index / exercises.length} label={t.label} size="sm" />
        <span>{t.progress(index + 1, exercises.length)}</span>
      </div>

      <ExercisePrompt exercise={exercise} />

      {exercise.type === 'choice' && (
        <ChoiceInput
          exercise={exercise}
          selected={round.choice}
          revealed={checked !== null}
          // A click is the answer: no separate "Check" step.
          onSelect={(i) => dispatch({ type: 'check', exercise, response: i })}
        />
      )}
      {(exercise.type === 'gap' || exercise.type === 'transform') && (
        <TextAnswer
          key={exercise.id}
          value={round.text}
          onChange={(text) => dispatch({ type: 'write', text })}
          correct={checked ? checked.correct : null}
          label={t.answerLabel}
        />
      )}
      {exercise.type === 'order' && (
        <OrderInput
          exercise={exercise}
          picked={round.picked}
          revealed={checked !== null}
          onChange={(picked) => dispatch({ type: 'arrange', picked })}
        />
      )}

      {checked && <ExerciseFeedback exercise={exercise} checked={checked} />}

      <div className={styles.actions}>
        {checked ? (
          <Button type="submit" variant="primary" size="lg">
            {isLast ? t.finish : t.continue}
          </Button>
        ) : (
          exercise.type !== 'choice' && (
            <Button type="submit" variant="primary" size="lg" disabled={!hasAnswer(response)}>
              {t.check}
            </Button>
          )
        )}
      </div>
    </form>
  )
}
