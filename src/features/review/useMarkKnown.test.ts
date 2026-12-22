import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { Word } from '@/lib/db/types'
import { markWordKnown } from './reviewRepo'
import { SETTLE_MS, useMarkKnown } from './useMarkKnown'

vi.mock('./reviewRepo', () => ({ markWordKnown: vi.fn() }))

const word = (id: string) => ({ id, term: id }) as Word
const wait = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms))
function setup(onKnown?: (updated: Word) => void) {
  return renderHook(({ shown }: { shown: Word | null }) => useMarkKnown(shown, onKnown), {
    initialProps: { shown: word('busy') as Word | null },
  })
}

describe('useMarkKnown', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.mocked(markWordKnown).mockReset().mockResolvedValue(word('busy'))
  })
  afterEach(() => vi.useRealTimers())

  it('sleeps until the next word has come and been seen, however long that takes', async () => {
    const onKnown = vi.fn()
    const { result, rerender } = setup(onKnown)
    expect(result.current.marking).toBe(false)
    await act(() => result.current.markKnown())
    expect(markWordKnown).toHaveBeenCalledWith('busy')
    expect(onKnown).toHaveBeenCalledWith(word('busy'))

    // A slow phone: the marked word is still on the screen.
    await wait(SETTLE_MS * 5)
    expect(result.current.marking).toBe(true)

    rerender({ shown: word('arrive') })
    await wait(SETTLE_MS - 1)
    expect(result.current.marking).toBe(true)
    await wait(1)
    expect(result.current.marking).toBe(false)
  })

  it('wakes up after the last new word as well', async () => {
    const { result, rerender } = setup()
    await act(() => result.current.markKnown())
    rerender({ shown: null })
    await wait(SETTLE_MS)
    expect(result.current.marking).toBe(false)
  })

  it('can be tried again when saving fails', async () => {
    const onKnown = vi.fn()
    vi.mocked(markWordKnown).mockRejectedValue(new Error('no space'))
    const { result } = setup(onKnown)
    await act(() => result.current.markKnown())
    expect(onKnown).not.toHaveBeenCalled()
    expect(result.current.marking).toBe(false)
  })
})
