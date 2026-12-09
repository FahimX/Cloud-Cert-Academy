import { useSyncExternalStore } from 'react'
import { getProgress, subscribe, updateProgress } from '../services/store'
import type { ProgressState } from '../types/content'

export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, getProgress, getProgress)
}

export function mutate(fn: (s: ProgressState) => void) {
  updateProgress(fn)
}
