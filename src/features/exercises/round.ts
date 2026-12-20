import {
  checkExercise,
  orderedSentence,
  type AttemptResult,
  type CheckResult,
} from '@/lib/exercises/check'
import type { Exercise, ExerciseResponse } from '@/lib/exercises/types'

/** A round of exercises in progress: the answer being built, its check, the mistakes so far. */
export interface RoundState {
  index: number
  /** The answer on screen, one field per kind of input. */
  text: string
  choice: number | null
  picked: number[]
  /** Set once the answer on screen is checked. */
  checked: CheckResult | null
  /** Ids of the exercises answered wrongly. */
  mistakes: string[]
  /** Set when the last exercise is done. */
  result: AttemptResult | null
}

export type RoundAction =
  | { type: 'write'; text: string }
  | { type: 'arrange'; picked: number[] }
  | { type: 'check'; exercise: Exercise; response: ExerciseResponse }
  | { type: 'next'; total: number }
  | { type: 'retry' }

const freshStep = () => ({ text: '', choice: null, picked: [], checked: null })

export const startRound = (): RoundState => ({
  index: 0,
  mistakes: [],
  result: null,
  ...freshStep(),
})

/** The answer on screen in the shape `checkExercise` takes. */
export function responseOf(exercise: Exercise, state: RoundState): ExerciseResponse | null {
  switch (exercise.type) {
    case 'choice':
      return state.choice
    case 'order':
      return orderedSentence(exercise, state.picked)
    default:
      return state.text
  }
}

/** Something to check: an option picked, a word typed or a tile placed. */
export const hasAnswer = (response: ExerciseResponse | null): response is ExerciseResponse =>
  response !== null && response !== ''

/** The score once the last exercise is checked. */
export const roundResult = (state: RoundState, total: number): AttemptResult => ({
  correct: total - state.mistakes.length,
  total,
  mistakes: state.mistakes,
})

/** Answered something and not finished: leaving now would lose it. */
export const roundInProgress = (state: RoundState) =>
  state.result === null && (state.index > 0 || state.checked !== null)

export function roundReducer(state: RoundState, action: RoundAction): RoundState {
  switch (action.type) {
    case 'write':
      return { ...state, text: action.text }
    case 'arrange':
      return { ...state, picked: action.picked }
    case 'check': {
      if (state.checked) return state
      const checked = checkExercise(action.exercise, action.response)
      return {
        ...state,
        // Clicking an option is the answer itself, so the choice is kept here.
        choice: typeof action.response === 'number' ? action.response : state.choice,
        checked,
        mistakes: checked.correct ? state.mistakes : [...state.mistakes, action.exercise.id],
      }
    }
    case 'next':
      if (!state.checked) return state
      if (state.index + 1 >= action.total)
        return { ...state, result: roundResult(state, action.total) }
      return { ...state, ...freshStep(), index: state.index + 1 }
    case 'retry':
      return startRound()
  }
}
