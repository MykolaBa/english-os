import { act, fireEvent, render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import type { Exercise } from '@/lib/exercises/types'
import { ExerciseRunner } from './ExerciseRunner'

const exercises: Exercise[] = [1, 2].map((n) => ({
  id: `q${n}`,
  type: 'choice',
  prompt: `Question ${n}`,
  options: ['right', 'wrong'],
  answer: 0,
  explanation: 'Because.',
}))

function setup() {
  const router = createMemoryRouter(
    [
      {
        path: '/quiz',
        element: <ExerciseRunner exercises={exercises} onComplete={vi.fn()} onClose={vi.fn()} />,
      },
      { path: '/elsewhere', element: <p>Somewhere else</p> },
    ],
    { initialEntries: ['/quiz'] },
  )
  render(<RouterProvider router={router} />)
  return router
}

describe('leaving a round half done', () => {
  it('lets you go freely before the first answer', async () => {
    const router = setup()
    await act(() => router.navigate('/elsewhere'))
    expect(screen.getByText('Somewhere else')).toBeInTheDocument()
  })

  it('asks first once you have answered, and stays on "Keep going"', async () => {
    const router = setup()
    fireEvent.click(screen.getByRole('button', { name: 'right' }))
    await act(() => router.navigate('/elsewhere'))
    expect(screen.getByText('Leave this round?')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Keep going' }))
    expect(screen.queryByText('Somewhere else')).not.toBeInTheDocument()
    expect(screen.getByText('Question 1')).toBeInTheDocument()
  })

  it('goes on "Leave"', async () => {
    const router = setup()
    fireEvent.click(screen.getByRole('button', { name: 'right' }))
    await act(() => router.navigate('/elsewhere'))
    await act(async () => fireEvent.click(screen.getByRole('button', { name: 'Leave' })))
    expect(screen.getByText('Somewhere else')).toBeInTheDocument()
  })
})
