import type { Entry } from './entry'
import { adjectives } from './words/adjectives'
import { business } from './words/business'
import { city } from './words/city'
import { collocations } from './words/collocations'
import { commonVerbs } from './words/common-verbs'
import { education } from './words/education'
import { everyday } from './words/everyday'
import { feelings } from './words/feelings'
import { food } from './words/food'
import { health } from './words/health'
import { home } from './words/home'
import { ideas } from './words/ideas'
import { idioms } from './words/idioms'
import { interviews } from './words/interviews'
import { it } from './words/it'
import { linking } from './words/linking'
import { media } from './words/media'
import { nature } from './words/nature'
import { people } from './words/people'
import { phrasalVerbs } from './words/phrasal-verbs'
import { shopping } from './words/shopping'
import { society } from './words/society'
import { travel } from './words/travel'
import { work } from './words/work'

/**
 * Starter vocabulary (2000 words and phrases, A1–C1), imported into the database once
 * (see features/vocabulary/seed.ts). One file per collection in `words/`; each word belongs
 * to exactly one collection and no term repeats (vocabulary.test.ts checks it).
 * Transcriptions are British English IPA. To add words: append entries and bump
 * STARTER_VOCABULARY_VERSION — existing users get only the new ones.
 */

export {
  STARTER_COLLECTIONS,
  STARTER_VOCABULARY_VERSION,
  type StarterCollection,
} from './starterCollections'
export type { Entry } from './entry'

/** Words by collection slug. */
export const STARTER_WORDS: Record<string, Entry[]> = {
  adjectives,
  business,
  city,
  collocations,
  'common-verbs': commonVerbs,
  education,
  everyday,
  feelings,
  food,
  health,
  home,
  ideas,
  idioms,
  interviews,
  it,
  linking,
  media,
  nature,
  people,
  'phrasal-verbs': phrasalVerbs,
  shopping,
  society,
  travel,
  work,
}
