import { describe, expect, it } from 'vitest'
import { createInitialSrs } from '@/features/vocabulary/model'
import { TOMBSTONES_KEY, type Tombstone } from '@/lib/db/tombstones'
import type { ActivityEvent, Collection, ReviewLog, Word } from '@/lib/db/types'
import { mergeData, type SyncData } from './merge'

const empty = (): SyncData => ({
  words: [],
  collections: [],
  reviewLogs: [],
  activity: [],
  meta: [],
  lessonProgress: [],
  quizResults: [],
  readingProgress: [],
  interviewAnswers: [],
  writings: [],
  listeningProgress: [],
  library: [],
})
const data = (patch: Partial<SyncData>): SyncData => ({ ...empty(), ...patch })

const word = (id: string, patch: Partial<Word> = {}): Word => ({
  id,
  term: id,
  translation: `${id}-uk`,
  collectionIds: [],
  synonyms: [],
  antonyms: [],
  collocations: [],
  favorite: false,
  source: 'user',
  createdAt: 100,
  updatedAt: 100,
  srs: createInitialSrs(100),
  ...patch,
})
const reviewed = (w: Word, at: number, reps: number): Word => ({
  ...w,
  srs: { ...w.srs, status: 'learning', lastReviewedAt: at, reps },
})
const event = (at: number, id?: number): ActivityEvent => ({
  id,
  type: 'review',
  at,
  day: '2026-12-20',
  xp: 2,
  subject: 'deploy',
})
const log = (wordId: string, at: number, id?: number): ReviewLog => ({
  id,
  wordId,
  at,
  rating: 'good',
  mode: 'flashcards',
})
const tombstones = (...t: Tombstone[]) => [{ key: TOMBSTONES_KEY, value: t }]
const byId = <T extends { id: string }>(items: T[], id: string) => items.find((i) => i.id === id)

describe('mergeData', () => {
  it('keeps words added on either device, once', () => {
    const merged = mergeData(
      data({ words: [word('a'), word('b')] }),
      data({ words: [word('b'), word('c')] }),
    )
    expect(merged.words.map((w) => w.id).toSorted()).toEqual(['a', 'b', 'c'])
  })

  it('keeps an edit from one device and a review from the other', () => {
    const edited = word('a', { translation: 'нове', updatedAt: 300 })
    const studied = reviewed(word('a', { updatedAt: 200 }), 200, 3)
    for (const [l, r] of [
      [edited, studied],
      [studied, edited],
    ] as const) {
      const w = byId(mergeData(data({ words: [l] }), data({ words: [r] })).words, 'a')
      expect(w?.translation).toBe('нове')
      expect(w?.srs.reps).toBe(3)
    }
  })

  it('never lets a freshly seeded copy override an edit or bring back a deleted word', () => {
    const seed = (patch: Partial<Word>) => word('seed:word:busy', { source: 'seed', ...patch })
    const edited = seed({ translation: 'мій переклад', createdAt: 100, updatedAt: 150 })
    const pristineNewDevice = seed({ createdAt: 900, updatedAt: 900 })
    const merged = mergeData(data({ words: [pristineNewDevice] }), data({ words: [edited] }))
    expect(merged.words[0]?.translation).toBe('мій переклад')

    const deleted = mergeData(
      data({ words: [pristineNewDevice] }),
      data({ meta: tombstones({ table: 'words', id: 'seed:word:busy', at: 200 }) }),
    )
    expect(deleted.words).toEqual([])
  })

  it('spreads deletions, unless the record changed after it was deleted', () => {
    const gone = data({ meta: tombstones({ table: 'words', id: 'a', at: 500 }) })
    expect(mergeData(data({ words: [word('a', { updatedAt: 400 })] }), gone).words).toEqual([])
    expect(mergeData(gone, data({ words: [word('a', { updatedAt: 600 })] })).words).toHaveLength(1)
  })

  it('takes a deleted word’s review history with it', () => {
    const merged = mergeData(
      data({ words: [word('a')], reviewLogs: [log('a', 1), log('b', 2)] }),
      data({ meta: tombstones({ table: 'words', id: 'a', at: 500 }), words: [word('b')] }),
    )
    expect(merged.reviewLogs.map((l) => l.wordId)).toEqual(['b'])
  })

  it('removes a deleted collection from its words', () => {
    const shelf: Collection = { id: 'c1', name: 'Mine', source: 'user', createdAt: 10 }
    const merged = mergeData(
      data({ collections: [shelf], words: [word('a', { collectionIds: ['c1'] })] }),
      data({ meta: tombstones({ table: 'collections', id: 'c1', at: 50 }) }),
    )
    expect(merged.collections).toEqual([])
    expect(merged.words[0]?.collectionIds).toEqual([])
  })

  it('joins logs from both devices without duplicates, ignoring local ids', () => {
    const merged = mergeData(
      data({ activity: [event(1, 7), event(2, 8)] }),
      data({ activity: [event(2, 1), event(3, 2)] }),
    )
    expect(merged.activity.map((e) => e.at)).toEqual([1, 2, 3])
    expect(merged.activity.every((e) => e.id === undefined)).toBe(true)
  })

  it('keeps first-time dates, attempts and best scores from both sides', () => {
    const base = { lessonId: 'l', bookmarked: false, lastMistakes: [] }
    const merged = mergeData(
      data({
        lessonProgress: [
          {
            ...base,
            status: 'completed',
            attempts: 1,
            bestScore: 90,
            completedAt: 100,
            updatedAt: 100,
          },
        ],
      }),
      data({
        lessonProgress: [
          {
            ...base,
            status: 'in_progress',
            bookmarked: true,
            attempts: 3,
            bestScore: 60,
            updatedAt: 200,
          },
        ],
      }),
    ).lessonProgress[0]
    expect(merged).toMatchObject({ attempts: 3, bestScore: 90, completedAt: 100, bookmarked: true })
  })

  it('keeps saved writing versions from both devices', () => {
    const w = (at: number, updatedAt: number) => ({
      id: 'w',
      promptId: null,
      title: 'T',
      text: `text ${updatedAt}`,
      versions: [{ at, text: `v${at}`, words: 1 }],
      checked: [],
      createdAt: 1,
      updatedAt,
    })
    const merged = mergeData(data({ writings: [w(10, 20)] }), data({ writings: [w(30, 40)] }))
    expect(merged.writings[0]?.versions.map((v) => v.at)).toEqual([10, 30])
    expect(merged.writings[0]?.text).toBe('text 40')
  })

  it('shares starter-word bookkeeping but keeps device-only meta local', () => {
    const merged = mergeData(
      data({
        meta: [
          { key: 'backup.lastAt', value: 5 },
          { key: 'seed.vocabulary.version', value: 2 },
          { key: 'seed.vocabulary.ids', value: ['x', 'y'] },
        ],
      }),
      data({
        meta: [
          { key: 'backup.lastAt', value: 9 },
          { key: 'seed.vocabulary.version', value: 1 },
          { key: 'seed.vocabulary.ids', value: ['y', 'z'] },
        ],
      }),
    )
    const value = (key: string) => merged.meta.find((m) => m.key === key)?.value
    expect(value('backup.lastAt')).toBe(5)
    expect(value('seed.vocabulary.version')).toBe(2)
    expect(value('seed.vocabulary.ids')).toEqual(['x', 'y', 'z'])
  })

  it('gives the same result whichever device merges, so copies stop bouncing', () => {
    const seed = (createdAt: number) =>
      word('seed:word:busy', {
        source: 'seed',
        createdAt,
        updatedAt: createdAt,
        srs: createInitialSrs(createdAt),
      })
    const shelf = (createdAt: number): Collection => ({
      id: 'seed:collection:it',
      name: 'IT',
      source: 'seed',
      createdAt,
    })
    const phone = data({ words: [seed(100)], collections: [shelf(100)] })
    const laptop = data({ words: [seed(900)], collections: [shelf(900)] })
    expect(mergeData(phone, laptop)).toEqual(mergeData(laptop, phone))
    expect(mergeData(phone, laptop).words[0]?.srs.dueAt).toBe(100)
  })

  it('is stable: merging the result again changes nothing', () => {
    const a = data({
      words: [reviewed(word('a', { updatedAt: 200 }), 200, 2), word('b')],
      activity: [event(1, 3)],
      reviewLogs: [log('a', 200, 4)],
    })
    const b = data({
      words: [word('a', { translation: 'x', updatedAt: 300 })],
      activity: [event(5, 1)],
      meta: tombstones({ table: 'words', id: 'b', at: 400 }),
    })
    const once = mergeData(a, b)
    expect(mergeData(once, b)).toEqual(once)
    expect(mergeData(b, once)).toEqual(mergeData(once, once))
  })
})
