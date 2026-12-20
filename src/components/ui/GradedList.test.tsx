import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { GradedList, GradedRow } from './GradedList'
import { NoResults } from './NoResults'

describe('GradedRow', () => {
  it('links the whole row and marks the languages', () => {
    render(
      <MemoryRouter>
        <GradedList>
          <GradedRow
            to="/reading/what-is-an-api"
            level="B1"
            meta="IT, about 2 min to read"
            title="What is an API?"
            summary="Просте пояснення API."
            done
            status="Read, best 80%"
          />
        </GradedList>
      </MemoryRouter>,
    )
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', '/reading/what-is-an-api')
    expect(screen.getByRole('heading', { level: 2, name: 'What is an API?' })).toHaveAttribute(
      'lang',
      'en',
    )
    expect(screen.getByText('Просте пояснення API.')).toHaveAttribute('lang', 'uk')
    expect(link).toHaveTextContent('Read, best 80%')
  })
})

describe('NoResults', () => {
  it('uses the general wording unless the list names its own, and clears', () => {
    const onClear = vi.fn()
    const { rerender } = render(<NoResults onClear={onClear} />)
    expect(screen.getByRole('heading', { name: 'Nothing matches' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Clear filters' }))
    expect(onClear).toHaveBeenCalledOnce()

    rerender(<NoResults onClear={onClear} title="No lessons match" description="Try again." />)
    expect(screen.getByRole('heading', { name: 'No lessons match' })).toBeInTheDocument()
    expect(screen.getByText('Try again.')).toBeInTheDocument()
  })
})
