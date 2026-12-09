import { lazy, Suspense, useState } from 'react'
import { Link } from 'react-router-dom'
import { useProgress } from '../hooks/useProgress'
import { accuracyColor, readinessLevel } from '../utils'

const DomainBreakdown = lazy(() => import('./DashboardDomainBreakdown'))

export default function Dashboard() {
  const progress = useProgress()
  const attempts = progress.attempts
  const correct = attempts.filter((attempt) => attempt.correct).length
  const accuracy = attempts.length ? Math.round((correct / attempts.length) * 100) : 0
  const readiness = readinessLevel(accuracy)
  const lessonsDone = Object.keys(progress.completedLessons).length
  const mocks = progress.mockHistory
  const lastMock = mocks[mocks.length - 1]
  const [showMastery, setShowMastery] = useState(false)

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-[var(--muted)]">Welcome back{progress.settings.name ? `, ${progress.settings.name}` : ''}. Independent certification prep — not affiliated with AWS or Microsoft.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card label="Questions attempted" value={attempts.length} sub={`${new Set(attempts.map((attempt) => attempt.questionId)).size} unique`} />
        <Card label="Accuracy" value={`${accuracy}%`} sub={readiness.label} cls={accuracyColor(accuracy)} />
        <Card label="Lessons completed" value={lessonsDone} />
        <Card label="Mock exams" value={mocks.length} sub={lastMock ? `Last: ${lastMock.pct}%` : 'None yet'} />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border bg-[var(--panel)] p-4">
          <h2 className="mb-3 font-semibold">Certification tracks</h2>
          <div className="space-y-3">
            {(['aws', 'azure'] as const).map((cert) => (
              <Link key={cert} to={`/${cert}`} className="flex items-center justify-between rounded-lg border p-3 hover:bg-[var(--panel-2)]">
                <div>
                  <div className={`font-semibold ${cert === 'aws' ? 'text-aws-500' : 'text-az-500'}`}>{cert === 'aws' ? 'AWS Cloud Practitioner (CLF-C02)' : 'Azure AI-200'}</div>
                  <div className="text-xs text-[var(--muted)]">Objectives, lessons, labs and practice questions</div>
                </div>
                <span aria-hidden="true" className="text-sm text-[var(--muted)]">→</span>
              </Link>
            ))}
          </div>
        </div>
        <div className="rounded-xl border bg-[var(--panel)] p-4">
          <h2 className="mb-3 font-semibold">Exam facts (verified)</h2>
          <ul className="space-y-2 text-sm">
            <li><b>AWS CLF-C02:</b> 65 questions (50 scored + 15 unscored), 90 min, scaled 100–1000, pass 700. Compensatory scoring.</li>
            <li><b>Azure AI-200:</b> 120 min, ~40–60 questions (count unpublished), scaled 700/1000 pass. Replaces retired AZ-204.</li>
            <li className="text-[var(--muted)]">Content counts and objective coverage are available in Settings → Coverage.</li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link to="/practice" className="min-h-11 rounded-lg bg-aws-500 px-3 py-2 text-sm font-semibold text-black">Start practicing</Link>
            <Link to="/exams" className="min-h-11 rounded-lg border px-3 py-2 text-sm">Mock exams</Link>
          </div>
        </div>
      </div>
      <details className="rounded-xl border bg-[var(--panel)] p-4" onToggle={(event) => setShowMastery(event.currentTarget.open)}>
        <summary className="cursor-pointer font-semibold">Domain mastery <span className="text-xs font-normal text-[var(--muted)]">— load detailed coverage</span></summary>
        {showMastery && (
          <Suspense fallback={<p className="mt-3 text-sm text-[var(--muted)]" role="status">Loading domain coverage…</p>}>
            <DomainBreakdown attempts={attempts} />
          </Suspense>
        )}
      </details>
    </div>
  )
}

function Card({ label, value, sub, cls }: { label: string; value: string | number; sub?: string; cls?: string }) {
  return (
    <div className="rounded-xl border bg-[var(--panel)] p-4">
      <div className="text-xs text-[var(--muted)]">{label}</div>
      <div className={`mt-1 text-2xl font-bold ${cls ?? ''}`}>{value}</div>
      {sub && <div className="mt-1 text-xs text-[var(--muted)]">{sub}</div>}
    </div>
  )
}
