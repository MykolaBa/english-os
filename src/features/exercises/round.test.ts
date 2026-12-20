import { describe, expect, it } from 'vitest'
import { orderTiles } from '@/lib/exercises/check'
import type { Exercise, OrderExercise } from '@/lib/exercises/types'
import {
  hasAnswer,
  responseOf,
  roundInProgress,
  roundReducer,
  startRound,
  type RoundAction,
  type RoundState,
} from './round'

const choice: Exercise = {
  id: 'c1',
  type: 'choice',
  prompt: 'She ___ tea.',
  options: ['drinks', 'drink'],
  answer: 0,
  explanation: 'He/she/it + -s.',
}
const gap: Exercise = {
  id: 'g1',
  type: 'gap',
  prompt: 'They ___ (work) here.',
  answers: ['work'],
  explanation: 'They + V.',
}
const order: OrderExercise = {
  id: 'o1',
  type: 'order',
  tokens: ['I', 'like', 'tea'],
  answers: ['I like tea'],
  explanation: 'S + V + O.',
}

const play = (actions: RoundAction[], state = startRound()) => actions.reduce(roundReducer, state)

describe('roundReducer', () => {
  it('keeps a wrong answer as a mistake, and a right one not', () => {
    const wrong = play([{ type: 'check', exercise: choice, response: 1 }])
    expect(wrong.checked).toEqual({ correct: false, expected: 'drinks' })
    expect(wrong.choice).toBe(1)
    expect(wrong.mistakes).toEqual(['c1'])

    const right = play([{ type: 'check', exercise: choice, response: 0 }])
    expect(right.checked?.correct).toBe(true)
    expect(right.mistakes).toEqual([])
  })

  it('checks an answer only once', () => {
    const twice = play([
      { type: 'check', exercise: choice, response: 1 },
      { type: 'check', exercise: choice, response: 0 },
    ])
    expect(twice.checked?.correct).toBe(false)
    expect(twice.mistakes).toEqual(['c1'])
  })

  it('moves on only after a check, with a clean answer', () => {
    const typed = play([{ type: 'write', text: 'works' }])
    expect(play([{ type: 'next', total: 2 }], typed)).toBe(typed)

    const moved = play(
      [
        { type: 'check', exercise: gap, response: 'works' },
        { type: 'next', total: 2 },
      ],
      typed,
    )
    expect(moved).toMatchObject({ index: 1, text: '', choice: null, picked: [], checked: null })
    expect(moved.mistakes).toEqual(['g1'])
    expect(moved.result).toBeNull()
  })

  it('scores the round after the last exercise and starts over on retry', () => {
    const done = play([
      { type: 'check', exercise: choice, response: 1 },
      { type: 'next', total: 2 },
      { type: 'write', text: 'work' },
      { type: 'check', exercise: gap, response: 'work' },
      { type: 'next', total: 2 },
    ])
    expect(done.result).toEqual({ correct: 1, total: 2, mistakes: ['c1'] })
    expect(roundInProgress(done)).toBe(false)
    expect(play([{ type: 'retry' }], done)).toEqual(startRound())
  })
})

describe('responseOf and progress', () => {
  it('reads the answer each kind of exercise takes', () => {
    const tiles = orderTiles(order)
    const picked = ['I', 'like', 'tea'].map((w) => tiles.indexOf(w))
    const state: RoundState = { ...startRound(), text: 'work', choice: 1, picked }
    expect(responseOf(choice, state)).toBe(1)
    expect(responseOf(gap, state)).toBe('work')
    expect(responseOf(order, state)).toBe('I like tea')
  })

  it('needs an answer before checking', () => {
    expect(hasAnswer(null)).toBe(false)
    expect(hasAnswer('')).toBe(false)
    expect(hasAnswer(0)).toBe(true)
    expect(hasAnswer('work')).toBe(true)
  })

  it('counts as in progress from the first check', () => {
    expect(roundInProgress(startRound())).toBe(false)
    expect(roundInProgress(play([{ type: 'write', text: 'x' }]))).toBe(false)
    expect(roundInProgress(play([{ type: 'check', exercise: gap, response: 'x' }]))).toBe(true)
  })
})
