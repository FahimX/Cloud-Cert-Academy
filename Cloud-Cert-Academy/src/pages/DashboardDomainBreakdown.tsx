import { ALL_DOMAINS, ALL_QUESTIONS } from '../data'
import type { AttemptRecord } from '../types/content'

export default function DashboardDomainBreakdown({ attempts }: { attempts: AttemptRecord[] }) {
  const questionsById = new Map(ALL_QUESTIONS.map((question) => [question.id, question]))
  const rows = ALL_DOMAINS.map((domain) => {
    const questions = ALL_QUESTIONS.filter((question) => question.domainId === domain.id)
    const domainAttempts = attempts.filter((attempt) => questionsById.get(attempt.questionId)?.domainId === domain.id)
    const correct = domainAttempts.filter((attempt) => attempt.correct).length
    return {
      label: `${domain.id} ${domain.name}`,
      questionCount: questions.length,
      attemptCount: domainAttempts.length,
      accuracy: domainAttempts.length ? Math.round((correct / domainAttempts.length) * 100) : null,
    }
  })

  return (
    <div className="mt-3 grid gap-2 sm:grid-cols-2">
      {rows.map((row) => (
        <div key={row.label} className="flex items-center gap-3 text-sm">
          <div className="w-44 truncate text-[var(--muted)]">{row.label}</div>
          <div className="h-2 flex-1 rounded bg-[var(--panel-2)]">
            <div className="h-2 rounded bg-aws-500" style={{ width: `${row.accuracy ?? 0}%` }} />
          </div>
          <div className="w-16 text-right text-xs">{row.accuracy === null ? `${row.questionCount} q` : `${row.accuracy}% (${row.attemptCount})`}</div>
        </div>
      ))}
    </div>
  )
}
