import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../src/App'
import { ALL_MOCK_CONFIGS, ALL_QUESTIONS } from '../src/data'
import { getProgress, resetProgress } from '../src/services/store'
import { buildExamQuestions, computeExamResult } from '../src/utils/exams'

beforeEach(() => {
  resetProgress()
  window.confirm = vi.fn(() => true)
})

describe('mock exams', () => {
  it.each(['aws-mock-10', 'az-mock-11'])('renders the unseen-only route %s', async (mockId) => {
    render(<MemoryRouter initialEntries={[`/exams/${mockId}`]}><App /></MemoryRouter>)
    expect(await screen.findByText(/Question 1\/\d+/)).toBeInTheDocument()
  })

  it('builds unseen-only exams for both certification tracks without hooks outside React', () => {
    for (const cert of ['aws', 'azure'] as const) {
      const config = ALL_MOCK_CONFIGS.find((item) => item.cert === cert && item.unseenOnly)
      expect(config).toBeDefined()
      const questions = buildExamQuestions(config!)
      expect(questions.length).toBeGreaterThan(0)
      expect(questions.every((question) => question.cert === cert)).toBe(true)
      expect(new Set(questions.map((question) => question.id)).size).toBe(questions.length)
    }
  })

  it('grades only the latest answers when the timer expires and records one result', async () => {
    const config = ALL_MOCK_CONFIGS.find((item) => item.id === 'aws-mock-quick')!
    const originalDuration = config.timeLimitMin
    const originalCount = config.questionCount
    config.timeLimitMin = 1 / 60
    config.questionCount = 2
    vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval', 'Date'] })

    try {
      render(<MemoryRouter initialEntries={['/exams/aws-mock-quick']}><App /></MemoryRouter>)
      await screen.findByText(/Question 1\/2/)
      const option = screen.getAllByRole('button').find((button) =>
        button.hasAttribute('aria-pressed') && !button.hasAttribute('aria-label'),
      )
      expect(option).toBeDefined()
      fireEvent.click(option!)
      await act(async () => { vi.advanceTimersByTime(1000) })

      expect(await screen.findByText(/\/2 correct · 1 unanswered/)).toBeInTheDocument()
      expect(getProgress().mockHistory).toHaveLength(1)
      expect(getProgress().attempts).toHaveLength(1)
    } finally {
      config.timeLimitMin = originalDuration
      config.questionCount = originalCount
      vi.useRealTimers()
    }
  })

  it('requires an exact answer set when grading a multiple-response question', () => {
    const config = ALL_MOCK_CONFIGS.find((item) => item.id === 'aws-mock-quick')!
    const question = ALL_QUESTIONS.find((item) => item.cert === 'aws' && item.answer.length > 1)
    expect(question).toBeDefined()
    const result = computeExamResult(config, [question!], { [question!.id]: question!.answer }, new Set(), 0)
    expect(result.correct).toBe(1)
    expect(result.pct).toBe(100)
  })
})

describe('page interactions', () => {
  it('keeps the navigation available while routing unknown paths to the dashboard', async () => {
    render(<MemoryRouter initialEntries={['/not-a-route']}><App /></MemoryRouter>)
    expect(await screen.findByRole('heading', { name: 'Dashboard' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument()
    const menuButton = screen.getByRole('button', { name: 'Open navigation' })
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    fireEvent.click(menuButton)
    expect(menuButton).toHaveAttribute('aria-expanded', 'true')
  })

  it('updates practice filters and presents an explicit empty state', async () => {
    render(<MemoryRouter initialEntries={['/practice']}><App /></MemoryRouter>)
    const certFilter = await screen.findByRole('combobox', { name: 'Certification filter' })
    fireEvent.change(certFilter, { target: { value: 'azure' } })
    expect(await screen.findByText(/AZURE AZ-D/)).toBeInTheDocument()

    fireEvent.change(screen.getByRole('combobox', { name: 'Question set filter' }), { target: { value: 'bookmarks' } })
    expect(await screen.findByText('No questions match this filter.')).toBeInTheDocument()
  })

  it('supports keyboard flipping flashcards and persists plan duration choices', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<MemoryRouter initialEntries={['/flashcards']}><App /></MemoryRouter>)
    const card = await screen.findByRole('button', { name: 'Reveal flashcard answer' })
    card.focus()
    await user.keyboard('{Enter}')
    expect(screen.getByRole('button', { name: 'Show flashcard question' })).toHaveAttribute('aria-pressed', 'true')

    unmount()
    render(<MemoryRouter initialEntries={['/plans']}><App /></MemoryRouter>)
    fireEvent.change(await screen.findByRole('combobox', { name: 'Plan length' }), { target: { value: '7' } })
    fireEvent.click(screen.getByRole('button', { name: 'Start plan' }))
    expect(await screen.findByText(/Active plan: both · 30 min\/day · 7 days/)).toBeInTheDocument()
    expect(getProgress().studyPlan?.durationDays).toBe(7)
  })
})
