import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import type { Word } from '@/lib/db/types'
import { createInitialSrs } from '@/features/vocabulary/model'
import { Flashcard } from './Flashcard'
import { TypingCard } from './TypingCard'

const word: Word = {
  id: 'w1',
  term: 'deploy',
  translation: 'розгортати',
  partOfSpeech: 'verb',
  example: 'We deploy on Fridays.',
  exampleTranslation: 'Ми розгортаємо в п’ятницю.',
  collectionIds: [],
  synonyms: [],
  antonyms: [],
  collocations: [],
  favorite: false,
  source: 'user',
  createdAt: 0,
  updatedAt: 0,
  srs: { ...createInitialSrs(0), status: 'reviewing' },
}

describe('review cards', () => {
  it('asks from the Ukrainian side in reverse, then shows the example', () => {
    const { rerender } = render(
      <Flashcard
        word={word}
        direction="uk-en"
        revealed={false}
        showTranslations
        onReveal={vi.fn()}
      />,
    )
    expect(screen.getByText('розгортати')).toHaveAttribute('lang', 'uk')
    expect(screen.getByText('verb')).toBeInTheDocument()
    expect(screen.queryByText('We deploy on Fridays.')).toBeNull()

    rerender(
      <Flashcard word={word} direction="uk-en" revealed showTranslations onReveal={vi.fn()} />,
    )
    expect(screen.getByText('We deploy on Fridays.')).toHaveAttribute('lang', 'en')
    expect(screen.getByText('Ми розгортаємо в п’ятницю.')).toHaveAttribute('lang', 'uk')
  })

  it('hides the example translation when translations are off', () => {
    render(
      <Flashcard
        word={word}
        direction="en-uk"
        revealed
        showTranslations={false}
        onReveal={vi.fn()}
      />,
    )
    expect(screen.getByText('We deploy on Fridays.')).toBeInTheDocument()
    expect(screen.queryByText('Ми розгортаємо в п’ятницю.')).toBeNull()
  })

  it('gives the typing card the same Ukrainian prompt', () => {
    render(
      <TypingCard
        word={word}
        showTranslations
        autoPronounce={false}
        busy={false}
        onAnswer={vi.fn()}
      />,
    )
    expect(screen.getByText('розгортати')).toHaveAttribute('lang', 'uk')
    expect(screen.getByText('verb')).toBeInTheDocument()
  })
})
