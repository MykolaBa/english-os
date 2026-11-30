import { describe, expect, it } from 'vitest'
import type { CefrLevel } from '@/lib/db/types'
import { orderForLearning } from './learningOrder'

const w = (id: string, level: CefrLevel) => ({ id, level })

describe('orderForLearning', () => {
  it('puts easier levels first and alternates collections within a level', () => {
    const food = [w('f1', 'A1'), w('f2', 'B1'), w('f3', 'A1'), w('f4', 'A1')]
    const work = [w('w1', 'B1'), w('w2', 'A1')]
    expect(orderForLearning([food, work]).map((x) => x.id)).toEqual([
      'f1',
      'w2',
      'f3',
      'f4', // A1: food, work, food, food
      'f2',
      'w1', // B1
    ])
  })

  it('keeps every item exactly once', () => {
    const groups = [[w('a', 'C1'), w('b', 'A2')], [], [w('c', 'A2')]]
    const ids = orderForLearning(groups).map((x) => x.id)
    expect(ids.toSorted()).toEqual(['a', 'b', 'c'])
    expect(ids).toEqual(['b', 'c', 'a'])
  })
})
