import type { ProgressState } from '../types/content'

const KEY = 'cca-progress-v1'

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
    settings: { theme: 'dark', trackAccent: 'aws', name: 'Shahariar Fahim' },
  }
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return defaultProgress()
    const parsed = JSON.parse(raw) as Partial<ProgressState>
    return { ...defaultProgress(), ...parsed, settings: { ...defaultProgress().settings, ...(parsed.settings ?? {}) } }
  } catch {
    return defaultProgress()
  }
}

let state: ProgressState = loadProgress()
const listeners = new Set<() => void>()

export function getProgress(): ProgressState {
  return state
}

export function updateProgress(mutator: (s: ProgressState) => void) {
  mutator(state)
  state = { ...state }
  try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* storage full — ignore */ }
  listeners.forEach((l) => l())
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
    const parsed = JSON.parse(json) as ProgressState
    if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.attempts)) return false
    state = { ...defaultProgress(), ...parsed }
    localStorage.setItem(KEY, JSON.stringify(state))
    listeners.forEach((l) => l())
    return true
  } catch {
    return false
  }
}

export function resetProgress(cert?: 'aws' | 'azure') {
  if (!cert) {
    state = defaultProgress()
  } else {
    state.attempts = state.attempts.filter((a) => a.cert !== cert)
    state.mockHistory = state.mockHistory.filter((m) => m.cert !== cert)
    state.bookmarks = Object.fromEntries(
      Object.entries(state.bookmarks).filter(([id]) => !id.startsWith(cert === 'aws' ? 'AWS' : 'AZ')),
    )
    state.completedLessons = Object.fromEntries(
      Object.entries(state.completedLessons).filter(([id]) => !id.startsWith(cert === 'aws' ? 'aws-' : 'az-')),
    )
  }
  state = { ...state }
  localStorage.setItem(KEY, JSON.stringify(state))
  listeners.forEach((l) => l())
}
