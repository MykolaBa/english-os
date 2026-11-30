import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '@/lib/db/db'
import { EMPTY_DRAFT } from './model'
import { STARTER_COLLECTIONS, STARTER_WORDS } from '@/content/vocabulary/starterWords'
import { seedStarterVocabulary, seedWordId } from './seed'
import {
  addWord,
  createCollection,
  deleteCollection,
  deleteWord,
  DuplicateError,
  toggleFavorite,
  updateWord,
} from './wordsRepo'

const STARTER_COUNT = Object.values(STARTER_WORDS).flat().length

beforeEach(async () => {
  await Promise.all(db.tables.map((t) => t.clear()))
})

describe('wordsRepo', () => {
  it('adds a word, logs activity and rejects duplicates ignoring case', async () => {
    const word = await addWord({ ...EMPTY_DRAFT, term: 'Deploy', translation: 'деплоїти' })
    expect(word.srs.status).toBe('new')
    expect(await db.activity.count()).toBe(1)
    await expect(
      addWord({ ...EMPTY_DRAFT, term: ' deploy ', translation: 'x' }),
    ).rejects.toBeInstanceOf(DuplicateError)
  })

  it('updates, favorites and deletes a word with its review logs', async () => {
    const word = await addWord({ ...EMPTY_DRAFT, term: 'merge', translation: 'злити' })
    await updateWord(word.id, {
      ...EMPTY_DRAFT,
      term: 'merge',
      translation: 'змерджити',
      synonyms: 'combine',
    })
    await toggleFavorite(word.id)
    let stored = await db.words.get(word.id)
    expect(stored?.translation).toBe('змерджити')
    expect(stored?.synonyms).toEqual(['combine'])
    expect(stored?.favorite).toBe(true)

    await db.reviewLogs.add({ wordId: word.id, at: 1, rating: 'good', mode: 'flashcard' })
    await deleteWord(word.id)
    stored = await db.words.get(word.id)
    expect(stored).toBeUndefined()
    expect(await db.reviewLogs.count()).toBe(0)
  })

  it('removes a deleted collection from its words', async () => {
    const collection = await createCollection('Sprint')
    await expect(createCollection(' sprint ')).rejects.toBeInstanceOf(DuplicateError)
    const word = await addWord({
      ...EMPTY_DRAFT,
      term: 'standup',
      translation: 'стендап',
      collectionIds: [collection.id],
    })
    await deleteCollection(collection.id)
    expect((await db.words.get(word.id))?.collectionIds).toEqual([])
    expect(await db.collections.count()).toBe(0)
  })
})

describe('seedStarterVocabulary', () => {
  it('imports starter content exactly once', async () => {
    expect(await seedStarterVocabulary()).toBe(STARTER_COUNT)
    expect(await seedStarterVocabulary()).toBe(0)
    expect(await db.words.count()).toBe(STARTER_COUNT)
    expect(await db.collections.count()).toBe(STARTER_COLLECTIONS.length)
  })

  it('survives concurrent calls (React StrictMode runs effects twice)', async () => {
    await Promise.all([seedStarterVocabulary(), seedStarterVocabulary()])
    expect(await db.words.count()).toBe(STARTER_COUNT)
  })

  it('does not duplicate a word the user already added', async () => {
    await addWord({ ...EMPTY_DRAFT, term: 'Deploy', translation: 'мій переклад' })
    await seedStarterVocabulary()
    expect(await db.words.count()).toBe(STARTER_COUNT)
    expect(await db.words.get(seedWordId('deploy'))).toBeUndefined()
  })

  it('introduces A1 words first on a fresh install', async () => {
    await seedStarterVocabulary(1_000_000)
    const newest = await db.words.orderBy('createdAt').reverse().limit(20).toArray()
    expect(newest.every((w) => w.level === 'A1')).toBe(true)
    // Topics take turns: the first few words come from different collections.
    expect(new Set(newest.slice(0, 5).map((w) => w.collectionIds[0])).size).toBe(5)
  })

  it('updates an older starter set without touching the user’s words or deleted ones', async () => {
    // A v1 user: one starter word kept, one deleted, and their own word added later.
    const keptId = seedWordId('deploy')
    const deletedId = seedWordId('bug')
    await seedStarterVocabulary(5_000)
    await db.words.where('id').noneOf([keptId]).delete()
    await db.meta.bulkPut([
      { key: 'seed.vocabulary.version', value: 1 },
      { key: 'seed.vocabulary.ids', value: [keptId, deletedId] },
    ])
    const mine = await addWord({ ...EMPTY_DRAFT, term: 'rubber duck', translation: 'гумова качка' })

    const added = await seedStarterVocabulary(mine.createdAt + 10_000)
    expect(added).toBe(STARTER_COUNT - 2)
    expect(await db.words.get(deletedId)).toBeUndefined()
    // Shipped words go behind the user’s own in "newest first" order.
    const newest = await db.words.orderBy('createdAt').reverse().first()
    expect(newest?.id).toBe(mine.id)
    expect(await db.collections.count()).toBe(STARTER_COLLECTIONS.length)
  })

  it('has unique ids and complete translations', () => {
    const entries = Object.values(STARTER_WORDS).flat()
    expect(new Set(entries.map(([term]) => seedWordId(term))).size).toBe(entries.length)
    for (const [term, , , , translation, definition, example, exampleUk] of entries) {
      expect(
        [term, translation, definition, example, exampleUk].every((s) => s.trim().length > 0),
      ).toBe(true)
    }
  })
})
