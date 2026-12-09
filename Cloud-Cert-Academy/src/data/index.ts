import type { Question } from '../types/content'
import { choiceOrder } from '../utils/helpers'
import { AWS_QUESTIONS } from './aws/questions'
import { AZURE_QUESTIONS } from './azure/questions'
import { AWS_LESSONS } from './generatedLessons'
import { AZURE_LESSONS } from './generatedLessons'
import { AWS_LABS } from './aws/labs'
import { AZURE_LABS } from './azure/labs'
import { AWS_FLASHCARDS } from './aws/flashcards'
import { AZURE_FLASHCARDS } from './azure/flashcards'
import { AWS_MOCK_CONFIGS } from './aws/mockConfigs'
import { AZURE_MOCK_CONFIGS } from './azure/mockConfigs'
import { AWS_EXAM } from './aws/exam'
import { AZURE_EXAM } from './azure/exam'
import { AWS_DOMAINS } from './aws/objectives'
import { AZURE_DOMAINS } from './azure/objectives'
import { COMPARISONS as _COMPARISONS } from './comparisons'
import { TRAPS as _TRAPS } from './traps'
import { GLOSSARY as _GLOSSARY } from './glossary'

// Deterministically normalize each question: shuffle choice order by question-id
// hash so correct answers are not clustered at position 0 in source data.
function normalize(q: Question): Question {
  const order = choiceOrder(q.choices.length, hashSeed(q.id))
  return {
    ...q,
    choices: order.map((i) => q.choices[i]),
    choiceNotes: order.map((i) => q.choiceNotes[i]),
    answer: q.answer.map((ai) => order.indexOf(ai)).sort((a, b) => a - b),
  }
}
function hashSeed(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) }
  return h >>> 0
}

const _AWS = AWS_QUESTIONS.map(normalize)
const _AZ = AZURE_QUESTIONS.map(normalize)
export const ALL_QUESTIONS: Question[] = [..._AWS, ..._AZ]
export const ALL_LESSONS = [...AWS_LESSONS, ...AZURE_LESSONS]
export const ALL_LABS = [...AWS_LABS, ...AZURE_LABS]
export const ALL_FLASHCARDS = [...AWS_FLASHCARDS, ...AZURE_FLASHCARDS]
export const ALL_MOCK_CONFIGS = [...AWS_MOCK_CONFIGS, ...AZURE_MOCK_CONFIGS]
export const ALL_DOMAINS = [...AWS_DOMAINS, ...AZURE_DOMAINS]
export const EXAMS = { aws: AWS_EXAM, azure: AZURE_EXAM } as const
export const DOMAINS = { aws: AWS_DOMAINS, azure: AZURE_DOMAINS } as const

export const COMPARISONS = _COMPARISONS
export const TRAPS = _TRAPS
export const GLOSSARY = _GLOSSARY

export const stats = {
  questions: { aws: AWS_QUESTIONS.length, azure: AZURE_QUESTIONS.length, total: ALL_QUESTIONS.length },
  lessons: { aws: AWS_LESSONS.length, azure: AZURE_LESSONS.length, total: ALL_LESSONS.length },
  labs: { aws: AWS_LABS.length, azure: AZURE_LABS.length, total: ALL_LABS.length },
  flashcards: { aws: AWS_FLASHCARDS.length, azure: AZURE_FLASHCARDS.length, total: ALL_FLASHCARDS.length },
  mocks: { aws: AWS_MOCK_CONFIGS.length, azure: AZURE_MOCK_CONFIGS.length, total: ALL_MOCK_CONFIGS.length },
  comparisons: COMPARISONS.length, traps: TRAPS.length, glossary: GLOSSARY.length,
}

export const coverageReport = {
  aws: { questions: AWS_QUESTIONS.length, target: 1000, percent: Math.round((AWS_QUESTIONS.length / 1000) * 100) },
  azure: { questions: AZURE_QUESTIONS.length, target: 1000, percent: Math.round((AZURE_QUESTIONS.length / 1000) * 100) },
}
