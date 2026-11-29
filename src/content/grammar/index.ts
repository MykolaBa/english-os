import { articles } from './lessons/articles'
import { comparatives } from './lessons/comparatives'
import { conditionals } from './lessons/conditionals'
import { gerundInfinitive } from './lessons/gerundInfinitive'
import { modalsDeduction } from './lessons/modalsDeduction'
import { modalsObligation } from './lessons/modalsObligation'
import { passiveVoice } from './lessons/passiveVoice'
import { pastContinuous } from './lessons/pastContinuous'
import { pastPerfect } from './lessons/pastPerfect'
import { pastSimple } from './lessons/pastSimple'
import { presentPerfect } from './lessons/presentPerfect'
import { presentPerfectContinuous } from './lessons/presentPerfectContinuous'
import { presentSimpleContinuous } from './lessons/presentSimpleContinuous'
import { relativeClauses } from './lessons/relativeClauses'
import { reportedSpeech } from './lessons/reportedSpeech'
import { usedTo } from './lessons/usedTo'
import { willGoingTo } from './lessons/willGoingTo'
import { wishes } from './lessons/wishes'
import { zeroThirdConditional } from './lessons/zeroThirdConditional'
import type { GrammarLesson } from './types'

/** The course in study order. New lessons: add the file, then list it here. */
export const GRAMMAR_LESSONS: readonly GrammarLesson[] = [
  // A2
  presentSimpleContinuous,
  pastSimple,
  pastContinuous,
  willGoingTo,
  comparatives,
  articles,
  modalsObligation,
  // B1
  presentPerfect,
  presentPerfectContinuous,
  pastPerfect,
  usedTo,
  conditionals,
  zeroThirdConditional,
  gerundInfinitive,
  modalsDeduction,
  passiveVoice,
  reportedSpeech,
  relativeClauses,
  // B2
  wishes,
]

const BY_ID = new Map(GRAMMAR_LESSONS.map((lesson) => [lesson.id, lesson]))

export const getLesson = (id: string): GrammarLesson | undefined => BY_ID.get(id)

export type { CheatLine, Example, GrammarCategory, GrammarLesson, Source } from './types'
export { GRAMMAR_CATEGORIES } from './types'
