import { useState } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { BackRow } from './BackLink'
import { Button } from './Button'
import { DetailHero } from './DetailHero'
import { EntryExample, EntryHeadword } from './Entry'
import { RowButton, RowLink, RowList, RowStatus } from './RowList'
import { SearchField } from './SearchField'
import { Section } from './Section'

describe('RowList', () => {
  it('makes the whole row the link and sets English titles apart', () => {
    render(
      <MemoryRouter>
        <RowList>
          <RowLink
            to="/it-english/phrases/standup"
            lang="en"
            title="Daily stand-up"
            text={<span lang="uk">Що сказати на щоденній зустрічі.</span>}
            aside={<RowStatus done>Confident</RowStatus>}
          />
          <RowLink
            to="/writing/1"
            title="Untitled"
            aside={<RowStatus done={false}>Draft</RowStatus>}
          />
        </RowList>
      </MemoryRouter>,
    )
    const [content, draft] = screen.getAllByRole('link')
    expect(content).toHaveAttribute('href', '/it-english/phrases/standup')
    expect(screen.getByText('Daily stand-up')).toHaveAttribute('lang', 'en')
    expect(screen.getByText('Що сказати на щоденній зустрічі.')).toHaveAttribute('lang', 'uk')
    // Interface text is not marked as English content.
    expect(screen.getByText('Untitled')).not.toHaveAttribute('lang')
    // Only a finished row gets the check icon.
    expect(content?.querySelector('svg')).not.toBeNull()
    expect(draft?.querySelector('svg')).toBeNull()
  })

  it('runs a button row', () => {
    const onClick = vi.fn()
    render(
      <RowList>
        <RowButton title="Free writing" text="Start from a blank page" onClick={onClick} />
      </RowList>,
    )
    fireEvent.click(screen.getByRole('button', { name: /Free writing/ }))
    expect(onClick).toHaveBeenCalledOnce()
  })
})

describe('DetailHero', () => {
  it('sets the title as an English h1 and the summary as Ukrainian', () => {
    render(
      <DetailHero
        meta={<span>B1</span>}
        title="Tell me about yourself"
        titleAction={<button type="button">Listen</button>}
        summary="Коротко про себе."
      >
        <button type="button">Edit</button>
      </DetailHero>,
    )
    expect(screen.getByRole('heading', { level: 1 })).toHaveAttribute('lang', 'en')
    expect(screen.getByText('Коротко про себе.')).toHaveAttribute('lang', 'uk')
    expect(screen.getByRole('button', { name: 'Listen' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Edit' })).toBeInTheDocument()
  })
})

describe('BackRow', () => {
  it('goes back to the list and holds the item’s actions only when there are any', () => {
    const { container, rerender } = render(
      <MemoryRouter>
        <BackRow to="/vocabulary" label="Vocabulary">
          <Button>Edit</Button>
        </BackRow>
      </MemoryRouter>,
    )
    expect(screen.getByRole('link', { name: 'Vocabulary' })).toHaveAttribute('href', '/vocabulary')
    expect(screen.getByRole('button', { name: 'Edit' })).toBeInTheDocument()

    rerender(
      <MemoryRouter>
        <BackRow to="/vocabulary" label="Vocabulary" />
      </MemoryRouter>,
    )
    expect(container.querySelector('a')?.nextElementSibling).toBeNull()
  })
})

describe('Section', () => {
  it('is a region named by its own heading, unique per instance', () => {
    render(
      <>
        <Section title="Phrases" description="For everyday work.">
          <p>One</p>
        </Section>
        <Section title="Interview">
          <p>Two</p>
        </Section>
      </>,
    )
    expect(screen.getByRole('region', { name: 'Phrases' })).toHaveTextContent('For everyday work.')
    expect(screen.getByRole('region', { name: 'Interview' })).toHaveTextContent('Two')
  })
})

describe('SearchField', () => {
  it('is labelled and reports what was typed', () => {
    function Harness() {
      const [query, setQuery] = useState('')
      return (
        <>
          <SearchField label="Search words" placeholder="Word…" value={query} onChange={setQuery} />
          <output>{query}</output>
        </>
      )
    }
    render(<Harness />)
    fireEvent.change(screen.getByRole('searchbox', { name: 'Search words' }), {
      target: { value: 'deploy' },
    })
    expect(screen.getByRole('status')).toHaveTextContent('deploy')
  })
})

describe('EntryExample', () => {
  it('marks the example English and the translation Ukrainian', () => {
    const { rerender } = render(
      <EntryExample example="We deploy on Fridays." translation="Ми деплоїмо в п’ятницю." />,
    )
    expect(screen.getByText('We deploy on Fridays.')).toHaveAttribute('lang', 'en')
    expect(screen.getByText('Ми деплоїмо в п’ятницю.')).toHaveAttribute('lang', 'uk')

    rerender(<EntryExample example="We deploy on Fridays." />)
    expect(screen.queryByText('Ми деплоїмо в п’ятницю.')).toBeNull()
  })
})

describe('EntryHeadword', () => {
  const headword = (highlighted: boolean) => (
    <MemoryRouter>
      <EntryHeadword
        term="run out of"
        as="h2"
        to="/vocabulary/1"
        highlighted={highlighted}
        className="row"
      />
    </MemoryRouter>
  )

  it('marks the word of the day, which stays the name of the heading and its link', () => {
    render(headword(true))
    const heading = screen.getByRole('heading', { level: 2, name: 'run out of' })
    expect(heading.querySelector('mark')).toHaveTextContent('run out of')
    expect(screen.getByRole('link', { name: 'run out of' })).toHaveAttribute(
      'href',
      '/vocabulary/1',
    )
  })

  it('leaves other headwords plain', () => {
    render(headword(false))
    expect(screen.getByRole('heading', { name: 'run out of' }).querySelector('mark')).toBeNull()
  })
})
