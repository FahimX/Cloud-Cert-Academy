// ── Cloud Certification Academy — core content & progress types ──────────────

export type CertId = 'aws' | 'azure'
export type Difficulty = 'beginner' | 'intermediate' | 'advanced' | 'exam'
export type QuestionType =
  | 'mcq'            // single correct answer
  | 'multi'          // multiple correct answers
  | 'scenario'       // scenario-based mcq
  | 'service-id'     // identify the service
  | 'comparison'     // compare two or more services
  | 'troubleshoot'   // troubleshooting scenario
  | 'cost'           // cost optimization
  | 'security'
  | 'architecture'
  | 'matching'
  | 'ordering'
  | 'code'           // code interpretation / completion (azure)

export interface Question {
  id: string
  cert: CertId
  domainId: string          // e.g. 'D1' or 'AZ-D1'
  domainName: string
  objectiveId: string       // official task statement id, e.g. '1.1' or 'AZ-3.2'
  topic: string
  subtopic?: string
  difficulty: Difficulty
  type: QuestionType
  prompt: string
  choices: string[]         // for matching/ordering, labels may embed "A → B"
  answer: number[]          // indexes into choices (shuffled at runtime for display)
  explanation: string
  choiceNotes: string[]     // per-choice explanation, same order as `choices`
  source: { label: string; url: string; section?: string }
  verifiedAt: string        // ISO date
  priority: 'high' | 'medium' | 'low'
  relatedConcepts?: string[]
  estMinutes?: number
  verified?: boolean        // false => excluded from scored mocks until reviewed
}

export interface Domain {
  id: string
  name: string
  weight: number            // percent of scored content
  taskStatements: { id: string; text: string }[]
}

export interface ExamInfo {
  cert: CertId
  code: string
  title: string
  credential: string
  level: string
  durationMin: number
  questionCount: number      // scored questions used by our mocks
  questionRange?: string     // when official count unpublished
  passingScore: number       // scaled /1000
  scaleMax: number
  formats: string[]
  officialUrl: string
  studyGuideUrl: string
  verifiedAt: string
  notes: string[]
}

export interface LessonSection {
  heading: string
  body: string               // markdown-lite (paragraphs, **bold**, - lists, `code`)
}

export interface Lesson {
  id: string
  cert: CertId
  domainId: string
  objectiveIds: string[]
  title: string
  summary: string
  level: 'beginner' | 'all'
  sections: LessonSection[]
  terminology: { term: string; def: string }[]
  realWorld: string
  comparisons?: { a: string; b: string; point: string }[]
  traps: string[]
  keyFacts: string[]
  references: { label: string; url: string }[]
  estMinutes: number
  order: number
}

export interface Flashcard {
  id: string
  cert: CertId
  front: string
  back: string
  topic: string
  domainId?: string
}

export interface LabStep {
  instruction: string
  detail?: string
  choices?: { label: string; correct: boolean; feedback: string }[]
  codeTask?: { language: 'python' | 'json' | 'bash' | 'csharp' | 'kusto'; starter: string; expected: string; solution: string; hint: string }
}

export interface Lab {
  id: string
  cert: CertId
  domainId: string
  title: string
  description: string
  difficulty: Difficulty
  estMinutes: number
  simulated: boolean
  steps: LabStep[]
}

export interface Comparison {
  id: string
  cert: CertId
  title: string
  domainId: string
  items: { name: string; tagline: string; details: string[]; bestFor: string[]; avoidWhen: string[] }[]
  scenarios: { situation: string; answer: string; why: string }[]
  traps: string[]
}

export interface GlossaryTerm {
  id: string
  term: string
  simple: string
  technical: string
  example: string
  relatedServices: string[]
  examRelevance: string
  certs: CertId[]
  reference?: { label: string; url: string }
}

export interface Trap {
  id: string
  cert: CertId
  phrase: string            // e.g. "MOST cost-effective"
  meaning: string
  picks: { condition: string; favors: string }[]
  examples: string[]
}

export interface MockConfig {
  id: string
  cert: CertId
  name: string
  description: string
  domainFilter?: string[]   // domain ids; undefined = all
  difficultyFilter?: Difficulty[]
  questionCount?: number
  timeLimitMin?: number
  unseenOnly?: boolean
  focus?: string
}

export interface AttemptRecord {
  questionId: string
  cert: CertId
  correct: boolean
  firstTry: boolean
  timeMs: number
  at: number
  mode: 'practice' | 'mock' | 'review'
  mockId?: string
  selected?: number[]
}

export interface MockResult {
  id: string
  cert: CertId
  mockId: string
  mockName: string
  at: number
  durationSec: number
  timeLimitSec: number
  total: number
  correct: number
  unanswered: number
  answers: Record<string, number[]>
  flagged: string[]
  domainScores: Record<string, { correct: number; total: number }>
  pct: number
}

export interface ProgressState {
  attempts: AttemptRecord[]
  bookmarks: Record<string, boolean>
  reported: Record<string, string>   // questionId -> reason
  completedLessons: Record<string, boolean>
  lessonQuizBest: Record<string, number>
  flashcardState: Record<string, { known: number; learning: number; lastAt: number; interval: number }>
  mockHistory: MockResult[]
  studyPlan: {
    cert: CertId | 'both'
    targetDate?: string
    dailyMinutes: number
    startDate: string
    durationDays?: number
    completedDays: Record<string, string[]> // date -> lesson ids done
    currentDay: number
  } | null
  settings: {
    theme: 'light' | 'dark' | 'system'
    trackAccent: 'aws' | 'azure'
    name: string
    readinessOverrides?: Record<string, number>
  }
  lastVisit?: number
}
