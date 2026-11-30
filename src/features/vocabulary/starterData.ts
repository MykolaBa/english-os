import { STARTER_COLLECTIONS, STARTER_WORDS } from '@/content/vocabulary/starterWords'
import type { Collection, Word } from '@/lib/db/types'
import { orderForLearning } from './learningOrder'
import { createInitialSrs } from './model'
import { seedCollectionId, seedWordId } from './seedIds'

/**
 * The starter collections and words as database rows. Loaded on demand by seed.ts.
 * `newest` is the createdAt of the first word to learn; the rest count down from it, so
 * "newest first" (review queue, dashboard) introduces A1 words before B2 ones.
 */
export function buildStarterData(newest: number): { collections: Collection[]; words: Word[] } {
  const collections: Collection[] = STARTER_COLLECTIONS.map((c) => ({
    id: seedCollectionId(c.slug),
    name: c.name,
    description: c.description,
    icon: c.icon,
    source: 'seed',
    createdAt: newest,
  }))

  // Collections in their display order, each entry tagged with its collection.
  const groups = STARTER_COLLECTIONS.map((c) =>
    (STARTER_WORDS[c.slug] ?? []).map((entry) => ({ entry, slug: c.slug, level: entry[3] })),
  )

  const words: Word[] = orderForLearning(groups).map(({ entry, slug }, order) => {
    const [term, phonetic, partOfSpeech, level, translation, definition, example, exampleUk] = entry
    const createdAt = newest - order
    return {
      id: seedWordId(term),
      term,
      translation,
      definition,
      phonetic: phonetic || undefined,
      partOfSpeech,
      level,
      example,
      exampleTranslation: exampleUk,
      collectionIds: [seedCollectionId(slug)],
      synonyms: [],
      antonyms: [],
      collocations: [],
      favorite: false,
      source: 'seed',
      createdAt,
      updatedAt: createdAt,
      srs: createInitialSrs(createdAt),
    }
  })
  return { collections, words }
}
