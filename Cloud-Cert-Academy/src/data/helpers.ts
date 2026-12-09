import type { CertId, Difficulty, Question, QuestionType } from '../types/content'

export const VERIFIED_AT = '2026-12-07'

interface QInput {
  id: string
  cert: CertId
  domainId: string
  domainName: string
  objectiveId: string
  topic: string
  subtopic?: string
  difficulty: Difficulty
  type?: QuestionType
  prompt: string
  choices: string[]
  answer: number[]
  explanation: string
  choiceNotes: string[]
  source: { label: string; url: string; section?: string }
  priority?: 'high' | 'medium' | 'low'
  relatedConcepts?: string[]
  estMinutes?: number
}

export function q(input: QInput): Question {
  return {
    type: input.type ?? (input.answer.length > 1 ? 'multi' : 'mcq'),
    subtopic: undefined,
    priority: 'medium',
    estMinutes: 1,
    verifiedAt: VERIFIED_AT,
    verified: true,
    relatedConcepts: [],
    ...input,
  }
}
