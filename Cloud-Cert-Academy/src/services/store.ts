import type { AttemptRecord, CertId, MockResult, ProgressState } from '../types/content'

const KEY = 'cca-progress-v1'
const CORRUPT_BACKUP_KEY = 'cca-progress-v1-recovery-backup'

export function defaultProgress(): ProgressState {
  return {
    attempts: [],
    bookmarks: {},
    reported: {},
    completedLessons: {},
    lessonQuizBest: {},
    flashcardState: {},
    mockHistory: [],
    studyPlan: null,
    settings: { theme: 'dark', trackAccent: 'aws', name: '' },
  }
}

type JsonRecord = Record<string, unknown>

function isRecord(value: unknown): value is JsonRecord {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function isCert(value: unknown): value is CertId {
  return value === 'aws' || value === 'azure'
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

function isStringRecord(value: unknown): value is Record<string, string> {
  return isRecord(value) && Object.values(value).every((item) => typeof item === 'string')
}

function isBooleanRecord(value: unknown): value is Record<string, boolean> {
  return isRecord(value) && Object.values(value).every((item) => typeof item === 'boolean')
}

function isNumberRecord(value: unknown): value is Record<string, number> {
  return isRecord(value) && Object.values(value).every(isFiniteNumber)
}

function isAttempt(value: unknown): value is AttemptRecord {
  if (!isRecord(value)) return false
  return typeof value.questionId === 'string' && value.questionId.length > 0 &&
    isCert(value.cert) &&
    typeof value.correct === 'boolean' &&
    typeof value.firstTry === 'boolean' &&
    isFiniteNumber(value.timeMs) && value.timeMs >= 0 &&
    isFiniteNumber(value.at) && value.at >= 0 &&
    (value.mode === 'practice' || value.mode === 'mock' || value.mode === 'review') &&
    (value.mockId === undefined || typeof value.mockId === 'string') &&
    (value.selected === undefined || (Array.isArray(value.selected) && value.selected.every((index) =>
      Number.isInteger(index) && index >= 0,
    )))
}

function isMockResult(value: unknown): value is MockResult {
  if (!isRecord(value) || !isRecord(value.answers) || !isRecord(value.domainScores)) return false
  const answersValid = Object.values(value.answers).every((answer) =>
    Array.isArray(answer) && answer.every((index) => Number.isInteger(index) && index >= 0),
  )
  const domainsValid = Object.values(value.domainScores).every((score) =>
    isRecord(score) && isFiniteNumber(score.correct) && isFiniteNumber(score.total) &&
    score.correct >= 0 && score.total > 0 && score.correct <= score.total,
  )
  return typeof value.id === 'string' &&
    isCert(value.cert) &&
    typeof value.mockId === 'string' &&
    typeof value.mockName === 'string' &&
    isFiniteNumber(value.at) &&
    isFiniteNumber(value.durationSec) && value.durationSec >= 0 &&
    isFiniteNumber(value.timeLimitSec) && value.timeLimitSec >= 0 &&
    isFiniteNumber(value.total) && value.total >= 0 &&
    isFiniteNumber(value.correct) && value.correct >= 0 && value.correct <= value.total &&
    isFiniteNumber(value.unanswered) && value.unanswered >= 0 && value.unanswered <= value.total &&
    answersValid &&
    Array.isArray(value.flagged) && value.flagged.every((item) => typeof item === 'string') &&
    domainsValid &&
    isFiniteNumber(value.pct) && value.pct >= 0 && value.pct <= 100
}

function isFlashcardState(value: unknown): value is ProgressState['flashcardState'] {
  return isRecord(value) && Object.values(value).every((item) =>
    isRecord(item) && isFiniteNumber(item.known) && isFiniteNumber(item.learning) &&
    item.known >= 0 && item.learning >= 0 &&
    isFiniteNumber(item.lastAt) && item.lastAt >= 0 &&
    isFiniteNumber(item.interval) && item.interval >= 0,
  )
}

function isPercentRecord(value: unknown): value is Record<string, number> {
  return isNumberRecord(value) && Object.values(value).every((score) => score >= 0 && score <= 100)
}

function isStudyPlan(value: unknown): value is NonNullable<ProgressState['studyPlan']> {
  return isRecord(value) &&
    (value.cert === 'aws' || value.cert === 'azure' || value.cert === 'both') &&
    isFiniteNumber(value.dailyMinutes) && value.dailyMinutes > 0 &&
    typeof value.startDate === 'string' &&
    isRecord(value.completedDays) &&
    Object.values(value.completedDays).every((ids) => Array.isArray(ids) && ids.every((id) => typeof id === 'string')) &&
    typeof value.currentDay === 'number' && Number.isInteger(value.currentDay) && value.currentDay >= 0 &&
    (value.durationDays === undefined || (typeof value.durationDays === 'number' && Number.isInteger(value.durationDays) && value.durationDays > 0 && value.durationDays <= 365)) &&
    (value.targetDate === undefined || typeof value.targetDate === 'string')
}

function isSettings(value: unknown): value is Partial<ProgressState['settings']> {
  if (!isRecord(value)) return false
  const themeValid = value.theme === undefined || value.theme === 'light' || value.theme === 'dark' || value.theme === 'system'
  const accentValid = value.trackAccent === undefined || value.trackAccent === 'aws' || value.trackAccent === 'azure'
  const nameValid = value.name === undefined || typeof value.name === 'string'
  const readinessValid = value.readinessOverrides === undefined || isPercentRecord(value.readinessOverrides)
  return themeValid && accentValid && nameValid && readinessValid
}

function normalizeProgress(value: JsonRecord): { progress: ProgressState; recovered: boolean } {
  const base = defaultProgress()
  let recovered = false
  const take = <T>(key: string, valid: (item: unknown) => item is T, fallback: T): T => {
    const item = value[key]
    if (item === undefined) return fallback
    if (valid(item)) return item
    recovered = true
    return fallback
  }

  const attempts = Array.isArray(value.attempts)
    ? value.attempts.filter(isAttempt)
    : base.attempts
  if (value.attempts !== undefined && (!Array.isArray(value.attempts) || attempts.length !== value.attempts.length)) recovered = true
  const mockHistory = Array.isArray(value.mockHistory)
    ? value.mockHistory.filter(isMockResult)
    : base.mockHistory
  if (value.mockHistory !== undefined && (!Array.isArray(value.mockHistory) || mockHistory.length !== value.mockHistory.length)) recovered = true
  const bookmarks = take('bookmarks', isBooleanRecord, base.bookmarks)
  const reported = take('reported', isStringRecord, base.reported)
  const completedLessons = take('completedLessons', isBooleanRecord, base.completedLessons)
  const lessonQuizBest = take('lessonQuizBest', isPercentRecord, base.lessonQuizBest)
  const flashcardState = take('flashcardState', isFlashcardState, base.flashcardState)
  const settings = { ...base.settings }

  if (value.settings !== undefined) {
    if (isRecord(value.settings)) {
      if (value.settings.theme === 'light' || value.settings.theme === 'dark' || value.settings.theme === 'system') {
        settings.theme = value.settings.theme
      } else if (value.settings.theme !== undefined) recovered = true
      if (value.settings.trackAccent === 'aws' || value.settings.trackAccent === 'azure') {
        settings.trackAccent = value.settings.trackAccent
      } else if (value.settings.trackAccent !== undefined) recovered = true
      if (typeof value.settings.name === 'string') settings.name = value.settings.name
      else if (value.settings.name !== undefined) recovered = true
      if (value.settings.readinessOverrides !== undefined) {
        if (isPercentRecord(value.settings.readinessOverrides)) settings.readinessOverrides = value.settings.readinessOverrides
        else recovered = true
      }
    } else recovered = true
  }

  let studyPlan: ProgressState['studyPlan'] = null
  if (value.studyPlan !== undefined && value.studyPlan !== null) {
    if (isStudyPlan(value.studyPlan)) {
      studyPlan = { ...value.studyPlan, durationDays: value.studyPlan.durationDays ?? 14 }
    } else recovered = true
  }

  const lastVisit = isFiniteNumber(value.lastVisit) ? value.lastVisit : undefined
  if (value.lastVisit !== undefined && lastVisit === undefined) recovered = true
  const knownKeys = new Set([
    'attempts', 'bookmarks', 'reported', 'completedLessons', 'lessonQuizBest',
    'flashcardState', 'mockHistory', 'studyPlan', 'settings', 'lastVisit',
  ])
  if (Object.keys(value).some((key) => !knownKeys.has(key))) recovered = true

  return {
    progress: {
      attempts,
      bookmarks,
      reported,
      completedLessons,
      lessonQuizBest,
      flashcardState,
      mockHistory,
      studyPlan,
      settings,
      ...(lastVisit === undefined ? {} : { lastVisit }),
    },
    recovered,
  }
}

function isImportableProgress(value: unknown): value is JsonRecord {
  if (!isRecord(value) || !Array.isArray(value.attempts) || !value.attempts.every(isAttempt)) return false
  if (value.mockHistory !== undefined && (!Array.isArray(value.mockHistory) || !value.mockHistory.every(isMockResult))) return false
  if (value.bookmarks !== undefined && !isBooleanRecord(value.bookmarks)) return false
  if (value.reported !== undefined && !isStringRecord(value.reported)) return false
  if (value.completedLessons !== undefined && !isBooleanRecord(value.completedLessons)) return false
  if (value.lessonQuizBest !== undefined && !isPercentRecord(value.lessonQuizBest)) return false
  if (value.flashcardState !== undefined && !isFlashcardState(value.flashcardState)) return false
  if (value.studyPlan !== undefined && value.studyPlan !== null && !isStudyPlan(value.studyPlan)) return false
  if (value.settings !== undefined && !isSettings(value.settings)) return false
  if (value.lastVisit !== undefined && !isFiniteNumber(value.lastVisit)) return false
  return true
}

function notify() {
  listeners.forEach((listener) => listener())
}

function persist(next: ProgressState, allowCorruptReplacement = false): boolean {
  if (writeBlocked && !allowCorruptReplacement) {
    storageStatus = 'Saved progress could not be read. Changes are temporary until you import valid progress or reset saved data.'
    return false
  }
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
    writeBlocked = false
    storageStatus = ''
    return true
  } catch {
    storageStatus = 'Progress is available for this session but could not be saved in this browser. Check storage permissions or available space.'
    return false
  }
}

function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return defaultProgress()
    const parsed: unknown = JSON.parse(raw)
    if (!isRecord(parsed)) {
      writeBlocked = true
      storageStatus = 'Saved progress has an invalid format. It was left untouched; import valid progress or reset saved data to continue saving.'
      return defaultProgress()
    }
    const { progress, recovered } = normalizeProgress(parsed)
    if (recovered) {
      try {
        localStorage.setItem(CORRUPT_BACKUP_KEY, raw)
      } catch {
        writeBlocked = true
        storageStatus = 'Some saved progress fields were invalid. The original data was left untouched because a recovery backup could not be saved.'
        return progress
      }
      if (persist(progress, true)) storageStatus = 'Some saved progress fields were invalid. Valid entries were recovered and the original data was backed up in this browser.'
    }
    return progress
  } catch {
    writeBlocked = true
    storageStatus = 'Saved progress could not be read. The original browser data was left untouched; import valid progress or reset saved data to continue saving.'
    return defaultProgress()
  }
}

let storageStatus = ''
let writeBlocked = false
let state: ProgressState
const listeners = new Set<() => void>()

state = loadProgress()

export function getProgress(): ProgressState {
  return state
}

export function getProgressStorageStatus(): string {
  return storageStatus
}

export function updateProgress(mutator: (s: ProgressState) => void) {
  mutator(state)
  state = { ...state }
  persist(state)
  notify()
}

export function subscribe(fn: () => void) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export function exportProgress(): string {
  return JSON.stringify(state, null, 2)
}

export function importProgress(json: string): boolean {
  try {
    const parsed: unknown = JSON.parse(json)
    if (!isImportableProgress(parsed)) return false
    const { progress } = normalizeProgress(parsed)
    try {
      localStorage.setItem(KEY, JSON.stringify(progress))
    } catch {
      storageStatus = 'Import failed because this browser could not save progress. Your current progress was not replaced.'
      notify()
      return false
    }
    state = progress
    writeBlocked = false
    storageStatus = ''
    notify()
    return true
  } catch {
    return false
  }
}

export function resetProgress(cert?: CertId) {
  if (!cert) {
    state = defaultProgress()
  } else {
    state = {
      ...state,
      attempts: state.attempts.filter((attempt) => attempt.cert !== cert),
      mockHistory: state.mockHistory.filter((mock) => mock.cert !== cert),
      bookmarks: Object.fromEntries(
        Object.entries(state.bookmarks).filter(([id]) => !id.startsWith(cert === 'aws' ? 'AWS' : 'AZ')),
      ),
      completedLessons: Object.fromEntries(
        Object.entries(state.completedLessons).filter(([id]) => !id.startsWith(cert === 'aws' ? 'aws-' : 'az-')),
      ),
    }
  }
  persist(state, true)
  notify()
}
