import { describe, expect, it } from 'vitest'
import { filterGraded, levelsOf, topicsOf, type GradedFilter, type GradedItem } from './graded'
import { gradedFilterFromParams, gradedFilterToParams } from './useGradedFilter'

type Topic = 'a' | 'b' | 'c'
const items: GradedItem<Topic>[] = [
  { id: '1', level: 'B1', topic: 'a' },
  { id: '2', level: 'A2', topic: 'b' },
  { id: '3', level: 'B1', topic: 'b' },
]
const none: GradedFilter<Topic> = { level: '', topic: '', todoOnly: false }
const done = new Set(['3'])
const isDone = (id: string) => done.has(id)

describe('graded filters', () => {
  it('keeps everything without a filter, in order', () => {
    expect(filterGraded(items, none, isDone).map((i) => i.id)).toEqual(['1', '2', '3'])
  })

  it('combines level, topic and to-do filters', () => {
    expect(filterGraded(items, { ...none, level: 'B1' }, isDone).map((i) => i.id)).toEqual([
      '1',
      '3',
    ])
    expect(filterGraded(items, { ...none, topic: 'b' }, isDone).map((i) => i.id)).toEqual([
      '2',
      '3',
    ])
    const todoB1: GradedFilter<Topic> = { level: 'B1', topic: '', todoOnly: true }
    expect(filterGraded(items, todoB1, isDone).map((i) => i.id)).toEqual(['1'])
    expect(filterGraded(items, { ...none, topic: 'c' }, isDone)).toEqual([])
  })

  it('offers only levels and topics that have items', () => {
    expect(levelsOf(items)).toEqual(['A2', 'B1'])
    expect(topicsOf(items, ['c', 'b', 'a'])).toEqual(['b', 'a'])
  })
})

describe('graded filter in the URL', () => {
  it('round-trips and ignores unknown values', () => {
    const filter: GradedFilter<Topic> = { level: 'B2', topic: 'c', todoOnly: true }
    const params = gradedFilterToParams(filter)
    expect(params.toString()).toBe('level=B2&topic=c&todo=1')
    expect(gradedFilterFromParams(params, ['a', 'b', 'c'] as const)).toEqual(filter)
    const bad = new URLSearchParams('level=Z9&topic=hack&todo=yes')
    expect(gradedFilterFromParams(bad, ['a', 'b', 'c'] as const)).toEqual(none)
    expect(gradedFilterToParams(none).toString()).toBe('')
  })
})
