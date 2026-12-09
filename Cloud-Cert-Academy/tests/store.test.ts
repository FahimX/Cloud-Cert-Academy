import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const KEY = 'cca-progress-v1'

beforeEach(() => {
  vi.resetModules()
  localStorage.clear()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('progress storage', () => {
  it('rejects malformed imports without replacing current progress', async () => {
    const store = await import('../src/services/store')
    store.updateProgress((progress) => { progress.settings.name = 'Learner' })
    const before = store.exportProgress()

    expect(store.importProgress(JSON.stringify({ attempts: [{}] }))).toBe(false)
    expect(store.importProgress(JSON.stringify({ attempts: [], settings: { theme: 'secret' } }))).toBe(false)
    expect(store.exportProgress()).toBe(before)
  })

  it('fills legacy fields safely while preserving valid attempts', async () => {
    const store = await import('../src/services/store')
    const legacyAttempt = {
      questionId: 'AWS-LEGACY',
      cert: 'aws',
      correct: true,
      firstTry: true,
      timeMs: 1200,
      at: 1,
      mode: 'practice',
    }

    expect(store.importProgress(JSON.stringify({ attempts: [legacyAttempt] }))).toBe(true)
    expect(store.getProgress().attempts).toEqual([legacyAttempt])
    expect(store.getProgress().settings.name).toBe('')
    expect(store.getProgress().bookmarks).toEqual({})
  })

  it('does not overwrite unreadable saved data until the user imports or resets', async () => {
    const original = '{invalid progress'
    localStorage.setItem(KEY, original)
    const store = await import('../src/services/store')

    expect(store.getProgressStorageStatus()).toMatch(/left untouched/)
    store.updateProgress((progress) => { progress.settings.name = 'Temporary' })
    expect(localStorage.getItem(KEY)).toBe(original)
    expect(store.importProgress(JSON.stringify({ attempts: [] }))).toBe(true)
    expect(localStorage.getItem(KEY)).not.toBe(original)
    expect(store.getProgressStorageStatus()).toBe('')
  })

  it('recovers valid fields from malformed legacy data and retains a backup', async () => {
    const legacyAttempt = {
      questionId: 'AZ-LEGACY',
      cert: 'azure',
      correct: false,
      firstTry: false,
      timeMs: 800,
      at: 2,
      mode: 'review',
    }
    const original = JSON.stringify({ attempts: [legacyAttempt], bookmarks: ['bad'] })
    localStorage.setItem(KEY, original)
    const store = await import('../src/services/store')

    expect(store.getProgress().attempts).toEqual([legacyAttempt])
    expect(store.getProgress().bookmarks).toEqual({})
    expect(localStorage.getItem('cca-progress-v1-recovery-backup')).toBe(original)
    expect(store.getProgressStorageStatus()).toMatch(/recovered/)
  })

  it('leaves malformed saved data untouched if its recovery backup cannot be written', async () => {
    const raw = JSON.stringify({ attempts: [], bookmarks: ['bad'] })
    localStorage.setItem(KEY, raw)
    const originalSetItem = Storage.prototype.setItem
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(function (key, value) {
      if (key === 'cca-progress-v1-recovery-backup') throw new Error('quota exceeded')
      return originalSetItem.call(this, key, value)
    })

    const store = await import('../src/services/store')
    expect(localStorage.getItem(KEY)).toBe(raw)
    expect(store.getProgressStorageStatus()).toMatch(/backup could not be saved/)
  })
})
