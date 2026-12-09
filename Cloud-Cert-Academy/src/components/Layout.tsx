import { NavLink, Outlet } from 'react-router-dom'
import { Suspense, useEffect, useState } from 'react'
import { cn } from '../utils'
import { getProgressStorageStatus } from '../services/store'
import { useProgress, mutate } from '../hooks/useProgress'

const NAV = [
  { to: '/', label: 'Dashboard', icon: '⌂' },
  { to: '/aws', label: 'AWS CLF-C02', icon: '☁' },
  { to: '/azure', label: 'Azure AI-200', icon: '◆' },
  { to: '/courses', label: 'Courses', icon: '▤' },
  { to: '/practice', label: 'Practice', icon: '✎' },
  { to: '/exams', label: 'Mock Exams', icon: '◷' },
  { to: '/important', label: 'Must Know', icon: '★' },
  { to: '/mistakes', label: 'Mistakes', icon: '⚠' },
  { to: '/labs', label: 'Labs', icon: '⚗' },
  { to: '/coding', label: 'Coding', icon: '</>' },
  { to: '/comparisons', label: 'Comparisons', icon: '⇄' },
  { to: '/flashcards', label: 'Flashcards', icon: '▦' },
  { to: '/glossary', label: 'Glossary', icon: 'Aa' },
  { to: '/traps', label: 'Exam Traps', icon: '⚑' },
  { to: '/plans', label: 'Study Plans', icon: '◫' },
  { to: '/guides', label: 'Study Guides', icon: '▣' },
  { to: '/readiness', label: 'Readiness', icon: '◉' },
  { to: '/analytics', label: 'Analytics', icon: '◔' },
  { to: '/settings', label: 'Settings', icon: '⚙' },
]

export default function Layout() {
  const p = useProgress()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', p.settings.theme !== 'light')
  }, [p.settings.theme])
  const accuracy = p.attempts.length ? Math.round((p.attempts.filter((a) => a.correct).length / p.attempts.length) * 100) : 0
  const storageStatus = getProgressStorageStatus()

  return (
    <div className="flex h-full">
      <aside className={cn('fixed inset-y-0 left-0 z-40 w-60 flex flex-col border-r bg-[var(--panel)] transition-transform md:static md:translate-x-0', open ? 'translate-x-0' : '-translate-x-full')}>
        <div className="flex items-center gap-2 border-b px-4 py-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-aws-500 to-az-500 text-sm font-bold text-white">C</div>
          <div>
            <div className="text-sm font-bold">Cloud Cert Academy</div>
            <div className="text-[10px] text-[var(--muted)]">SFahim Dev Studio</div>
          </div>
        </div>
        <nav id="primary-navigation" className="flex-1 overflow-y-auto p-2" aria-label="Main navigation">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} onClick={() => setOpen(false)} className={({ isActive }) => cn('mb-0.5 flex min-h-11 items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors', isActive ? 'bg-[var(--panel-2)] font-semibold' : 'text-[var(--muted)] hover:bg-[var(--panel-2)]')}>
              <span className="w-5 text-center text-[var(--muted)]">{n.icon}</span>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t p-3 text-[10px] text-[var(--muted)]">
          <div className="mb-1">AWS CLF-C02 · Azure AI-200</div>
          <div>Independent study platform — not affiliated with AWS or Microsoft.</div>
        </div>
      </aside>
      {open && <button type="button" aria-label="Close navigation" className="fixed inset-0 z-30 cursor-default bg-black/40 md:hidden" onClick={() => setOpen(false)} />}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center gap-3 border-b bg-[var(--panel)] px-4 py-2.5">
          <button type="button" aria-label="Open navigation" aria-expanded={open} aria-controls="primary-navigation" className="min-h-11 min-w-11 rounded-md border md:hidden" onClick={() => setOpen(true)}>☰</button>
          <div className="flex-1" />
          <div className="text-xs text-[var(--muted)]">Accuracy: <span className="font-semibold">{accuracy}%</span></div>
          <button onClick={() => mutate((s) => { s.settings.theme = p.settings.theme === 'dark' ? 'light' : 'dark' })} className="rounded-md border px-2 py-1 text-xs">{p.settings.theme === 'dark' ? '☀' : '☾'}</button>
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {storageStatus && <p className="mx-auto mb-4 max-w-5xl rounded-lg border border-amber-500/40 bg-[var(--panel)] p-3 text-sm text-amber-600" role="status" aria-live="polite">{storageStatus}</p>}
          <Suspense fallback={<div className="mx-auto max-w-5xl rounded-lg border bg-[var(--panel)] p-4 text-sm text-[var(--muted)]" role="status">Loading page…</div>}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  )
}
