import { describe, it, expect } from 'vitest'
import { ALL_QUESTIONS, ALL_MOCK_CONFIGS, ALL_DOMAINS, ALL_LESSONS, ALL_LABS, ALL_FLASHCARDS, COMPARISONS, TRAPS, GLOSSARY } from '../src/data'
import { shuffle } from '../src/utils'
import { AWS_QUESTIONS } from '../src/data/aws/questions'
import { AZURE_QUESTIONS } from '../src/data/azure/questions'

describe('content validation', () => {
  it('has unique question IDs', () => {
    const ids = ALL_QUESTIONS.map((q) => q.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('every question has valid answers within choices', () => {
    for (const q of ALL_QUESTIONS) {
      expect(q.answer.length).toBeGreaterThan(0)
      for (const a of q.answer) {
        expect(a).toBeGreaterThanOrEqual(0)
        expect(a).toBeLessThan(q.choices.length)
      }
      expect(q.choices.length).toBeGreaterThanOrEqual(2)
      expect(q.explanation.length).toBeGreaterThan(20)
      expect(q.choiceNotes.length).toBe(q.choices.length)
      expect(q.source.url).toMatch(/^https?:/)
      expect(q.verifiedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })

  it('maps to valid domains', () => {
    const domainIds = new Set(ALL_DOMAINS.map((d) => d.id))
    for (const q of ALL_QUESTIONS) expect(domainIds.has(q.domainId)).toBe(true)
  })

  it('covers every domain', () => {
    for (const d of ALL_DOMAINS) {
      const qs = ALL_QUESTIONS.filter((q) => q.domainId === d.id)
      expect(qs.length, `domain ${d.id} has no questions`).toBeGreaterThan(0)
    }
  })

  it('has reasonable difficulty distribution', () => {
    const dist = { beginner: 0, intermediate: 0, advanced: 0, exam: 0 }
    ALL_QUESTIONS.forEach((q) => dist[q.difficulty]++)
    for (const k of Object.keys(dist) as (keyof typeof dist)[]) expect(dist[k]).toBeGreaterThan(5)
  })

  it('spreads correct answers across positions', () => {
    const pos = [0, 0, 0, 0]
    ALL_QUESTIONS.forEach((q) => q.answer.forEach((a) => { if (a < 4) pos[a]++ }))
    // no single position should hold >60% of first-answers
    const total = pos.reduce((s, n) => s + n, 0)
    expect(Math.max(...pos) / total).toBeLessThan(0.6)
  })

  it('has enough mock configs per cert', () => {
    expect(ALL_MOCK_CONFIGS.filter((m) => m.cert === 'aws').length).toBeGreaterThanOrEqual(15)
    expect(ALL_MOCK_CONFIGS.filter((m) => m.cert === 'azure').length).toBeGreaterThanOrEqual(15)
  })

  it('supporting content exists', () => {
    expect(ALL_LESSONS.length).toBeGreaterThan(20)
    expect(ALL_LABS.filter((l) => l.cert === 'aws').length).toBeGreaterThanOrEqual(20)
    expect(ALL_LABS.filter((l) => l.cert === 'azure').length).toBeGreaterThanOrEqual(20)
    expect(ALL_FLASHCARDS.length).toBeGreaterThan(100)
    expect(COMPARISONS.length).toBeGreaterThan(5)
    expect(TRAPS.length).toBeGreaterThan(5)
    expect(GLOSSARY.length).toBeGreaterThan(30)
  })
})

describe('engines', () => {
  it('shuffle is non-destructive and complete', () => {
    const a = [1, 2, 3, 4, 5]
    const b = shuffle(a)
    expect(b).toHaveLength(5)
    expect([...b].sort()).toEqual(a)
    expect(a).toEqual([1, 2, 3, 4, 5])
  })

  it('multi-answer grading logic', () => {
    // simulate exam grading: exact set match required
    const q = AWS_QUESTIONS.find((x) => x.answer.length > 1)!
    const sel = [...q.answer].sort()
    const ok = sel.length === q.answer.length && sel.every((i) => q.answer.includes(i))
    expect(ok).toBe(true)
    const partial = q.answer.slice(0, 1)
    const bad = partial.length === q.answer.length && partial.every((i) => q.answer.includes(i))
    expect(bad).toBe(false)
  })
})
