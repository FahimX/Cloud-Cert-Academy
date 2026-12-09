import { ALL_QUESTIONS } from '../data'
import type { AttemptRecord, MockConfig, Question } from '../types/content'
import { shuffle } from './helpers'

export function buildExamQuestions(cfg: MockConfig, attempts: AttemptRecord[] = []): Question[] {
  let pool = ALL_QUESTIONS.filter((question) => question.cert === cfg.cert && question.verified !== false)
  if (cfg.domainFilter?.length) pool = pool.filter((question) => cfg.domainFilter!.includes(question.domainId))
  if (cfg.difficultyFilter?.length) pool = pool.filter((question) => cfg.difficultyFilter!.includes(question.difficulty))
  if (cfg.unseenOnly) {
    const seen = new Set(attempts.map((attempt) => attempt.questionId))
    const unseen = pool.filter((question) => !seen.has(question.id))
    if (unseen.length >= (cfg.questionCount ?? 40)) pool = unseen
  }

  const target = cfg.questionCount ?? 50
  const byDomain = new Map<string, Question[]>()
  pool.forEach((question) => {
    if (!byDomain.has(question.domainId)) byDomain.set(question.domainId, [])
    byDomain.get(question.domainId)!.push(question)
  })
  const picked: Question[] = []
  const domains = [...byDomain.keys()]
  while (picked.length < target && domains.length) {
    for (const domain of domains) {
      const candidates = byDomain.get(domain)!
      if (candidates.length && picked.length < target) {
        picked.push(candidates.splice(Math.floor(Math.random() * candidates.length), 1)[0])
      }
    }
    if (domains.every((domain) => byDomain.get(domain)!.length === 0)) break
  }
  return shuffle(picked)
}

export function remapExamQuestion(question: Question): Question {
  const order = shuffle(question.choices.map((_, index) => index))
  const choices = order.map((index) => question.choices[index])
  const answer = question.answer.map((answerIndex) => order.indexOf(answerIndex)).sort((a, b) => a - b)
  const choiceNotes = order.map((index) => question.choiceNotes[index])
  return { ...question, choices, choiceNotes, answer }
}

export function computeExamResult(
  cfg: MockConfig,
  questions: Question[],
  answers: Record<string, number[]>,
  flagged: Set<string>,
  start: number,
) {
  let correct = 0
  let unanswered = 0
  const domainScores: Record<string, { correct: number; total: number }> = {}
  questions.forEach((question) => {
    const selected = answers[question.id] ?? []
    const isCorrect = selected.length === question.answer.length &&
      selected.every((index) => question.answer.includes(index))
    if (!selected.length) unanswered++
    else if (isCorrect) correct++
    domainScores[question.domainId] ??= { correct: 0, total: 0 }
    domainScores[question.domainId].total++
    if (isCorrect) domainScores[question.domainId].correct++
  })
  return {
    id: `mock-${Date.now()}`,
    cert: cfg.cert,
    mockId: cfg.id,
    mockName: cfg.name,
    at: Date.now(),
    durationSec: Math.round((Date.now() - start) / 1000),
    timeLimitSec: (cfg.timeLimitMin ?? 90) * 60,
    total: questions.length,
    correct,
    unanswered,
    answers: Object.fromEntries(Object.entries(answers)),
    flagged: [...flagged],
    domainScores,
    pct: questions.length ? Math.round((correct / questions.length) * 100) : 0,
  }
}
