import type { CefrLevel, PartOfSpeech } from '@/lib/db/types'

/** [term, phonetic, part of speech, level, translation, definition, example, example translation] */
export type Entry = [string, string, PartOfSpeech, CefrLevel, string, string, string, string]
