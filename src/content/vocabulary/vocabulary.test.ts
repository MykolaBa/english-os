import { describe, expect, it } from 'vitest'
import { seedWordId } from '@/features/vocabulary/seedIds'
import { TERM_MAX, TRANSLATION_MAX } from '@/lib/db/limits'
import { CEFR_LEVELS } from '@/lib/db/types'
import { STARTER_COLLECTIONS, STARTER_WORDS } from './starterWords'

const entries = Object.values(STARTER_WORDS).flat()
const CYRILLIC = /[Ѐ-ӿ]/
/** Looser than the id: ignores articles, "someone/something" and punctuation. */
const looseKey = (term: string) =>
  term
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/\b(someone|something|sb|sth|one's|your)\b/g, ' ')
    .replace(/[^a-z' ]/g, ' ')
    .replace(/^\s*(to|a|an|the)\s+/, '')
    .replace(/\s+/g, ' ')
    .trim()

describe('starter vocabulary', () => {
  it('has exactly 2000 words and phrases', () => {
    expect(entries).toHaveLength(2000)
  })

  it('never repeats a term, even loosely', () => {
    const ids = entries.map(([term]) => seedWordId(term))
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([])
    const keys = entries.map(([term]) => looseKey(term))
    expect(keys.filter((k, i) => keys.indexOf(k) !== i)).toEqual([])
  })

  it('files every word under a known collection, and every topic has words', () => {
    const slugs = new Set(STARTER_COLLECTIONS.map((c) => c.slug))
    for (const slug of Object.keys(STARTER_WORDS)) expect(slugs.has(slug), slug).toBe(true)
    for (const c of STARTER_COLLECTIONS) {
      if (c.slug === 'difficult' || c.slug === 'mistakes') continue
      expect(STARTER_WORDS[c.slug]?.length ?? 0, c.slug).toBeGreaterThanOrEqual(40)
    }
  })

  it('covers every level from A1 to C1', () => {
    const levels = new Set(entries.map((e) => e[3]))
    for (const level of CEFR_LEVELS.slice(0, 5)) expect(levels.has(level), level).toBe(true)
  })

  it('has complete, well-formed entries', () => {
    for (const [term, phonetic, , , uk, definition, example, exampleUk] of entries) {
      const where = `"${term}"`
      expect(term.trim(), where).toBe(term)
      expect(term.length, where).toBeLessThanOrEqual(TERM_MAX)
      expect(uk.length, where).toBeLessThanOrEqual(TRANSLATION_MAX)
      // English where English is expected, Ukrainian where Ukrainian is.
      for (const en of [term, definition, example]) expect(CYRILLIC.test(en), where).toBe(false)
      for (const ukText of [uk, exampleUk]) expect(CYRILLIC.test(ukText), where).toBe(true)
      expect(definition.length, where).toBeGreaterThan(2)
      expect(example, where).toMatch(/[.!?…”]$/)
      expect(phonetic === '' || /^\/[^/]+\/$/.test(phonetic), where).toBe(true)
    }
  })
})
