import { describe, expect, it } from 'vitest'
import { createInitialSrs } from '@/features/vocabulary/model'
import { markKnown, KNOWN_INTERVAL_DAYS } from '@/lib/srs/scheduler'
import type { Word } from '@/lib/db/types'
import { levelsBetween, wantsNewWord } from './newWords'

const word = (patch: Partial<Word>): Word => ({
  id: 'w',
  term: 'w',
  translation: 'в',
  collectionIds: [],
  synonyms: [],
  antonyms: [],
  collocations: [],
  favorite: false,
  source: 'seed',
  createdAt: 0,
  updatedAt: 0,
  srs: createInitialSrs(0),
  ...patch,
})

describe('new word filter', () => {
  it('lets everything through when nothing is chosen', () => {
    expect(wantsNewWord(word({ level: 'A1' }), { levels: [], collectionIds: [] })).toBe(true)
  })

  it('filters by level, but never drops a word without one', () => {
    const f = { levels: ['B1', 'B2'] as const, collectionIds: [] }
    expect(wantsNewWord(word({ level: 'A1' }), f)).toBe(false)
    expect(wantsNewWord(word({ level: 'B2' }), f)).toBe(true)
    expect(wantsNewWord(word({}), f)).toBe(true)
  })

  it('filters by topic: any of the chosen collections', () => {
    const f = { levels: [], collectionIds: ['it', 'work'] }
    expect(wantsNewWord(word({ collectionIds: ['food'] }), f)).toBe(false)
    expect(wantsNewWord(word({ collectionIds: ['food', 'work'] }), f)).toBe(true)
  })

  it('suggests the levels between where you are and where you aim', () => {
    expect(levelsBetween('A2', 'B2')).toEqual(['A2', 'B1', 'B2'])
    expect(levelsBetween('B2', 'B1')).toEqual(['B1', 'B2'])
  })
})

describe('markKnown', () => {
  it('counts the word as learned and checks it again in a month', () => {
    const now = new Date(2026, 11, 20, 15).getTime()
    const srs = markKnown(createInitialSrs(0), now)
    expect(srs.status).toBe('mastered')
    expect(srs.intervalDays).toBe(KNOWN_INTERVAL_DAYS)
    expect(srs.lastReviewedAt).toBe(now)
    expect(new Date(srs.dueAt).getDate()).toBe(new Date(2027, 0, 19).getDate())
  })
})
