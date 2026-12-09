import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useProgress, mutate } from '../hooks/useProgress'
import { ALL_QUESTIONS, ALL_LESSONS } from '../data'
import type { CertId, Question } from '../types/content'
import { shuffle } from '../utils'
import { cn } from '../utils'

function useQuestionPool(opts: { cert?: CertId; ids?: string[]; bookmarked?: boolean; incorrectOnly?: boolean; highPriority?: boolean }) {
  const p = useProgress()
  const bookmarkState = opts.bookmarked ? p.bookmarks : null
  const attemptState = opts.incorrectOnly ? p.attempts : null
  return useMemo(() => {
    let qs = ALL_QUESTIONS
    if (opts.cert) qs = qs.filter((q) => q.cert === opts.cert)
    if (opts.ids) qs = qs.filter((q) => opts.ids!.includes(q.id))
    if (bookmarkState) qs = qs.filter((q) => bookmarkState[q.id])
    if (opts.highPriority) qs = qs.filter((q) => q.priority === 'high')
    if (attemptState) {
      const wrong = new Set(attemptState.filter((attempt) => !attempt.correct).map((attempt) => attempt.questionId))
      qs = qs.filter((q) => wrong.has(q.id))
    }
    return qs
  }, [opts.cert, opts.ids, opts.highPriority, bookmarkState, attemptState])
}

function QuestionCard({ q, onNext, index, total }: { q: Question; onNext: () => void; index: number; total: number }) {
  const p = useProgress()
  const [selected, setSelected] = useState<number[]>([])
  const [revealed, setRevealed] = useState(false)
  const [order] = useState(() => shuffle(q.choices.map((_, i) => i)))
  const correctSet = new Set(q.answer)
  const allCorrect = selected.length === q.answer.length && selected.every((i) => correctSet.has(i))
  const bookmark = !!p.bookmarks[q.id]
  const lesson = ALL_LESSONS.find((l) => l.cert === q.cert && l.domainId === q.domainId)

  const submit = () => {
    if (selected.length === 0) return
    setRevealed(true)
    const correct = allCorrect
    mutate((s) => {
      s.attempts.push({ questionId: q.id, cert: q.cert, correct, firstTry: s.attempts.filter((a) => a.questionId === q.id).length === 0, timeMs: 0, at: Date.now(), mode: 'practice', selected })
    })
  }

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="flex items-center justify-between text-xs text-[var(--muted)]">
        <span>Question {index + 1} of {total} · {q.cert.toUpperCase()} {q.domainId} · {q.difficulty} · {q.type}</span>
        <div className="flex gap-2">
          <button type="button" aria-label={bookmark ? 'Remove bookmark' : 'Bookmark question'} onClick={() => mutate((s) => { s.bookmarks[q.id] = !bookmark })} className={cn('min-h-11 min-w-11 rounded border px-2 py-1', bookmark && 'border-aws-500 text-aws-500')}>{bookmark ? '★' : '☆'}</button>
          <button type="button" aria-label="Report question" onClick={() => { const reason = prompt('Report reason:'); if (reason) mutate((s) => { s.reported[q.id] = reason }) }} className="min-h-11 min-w-11 rounded border px-2 py-1">⚑</button>
        </div>
      </div>
      <div className="rounded-xl border bg-[var(--panel)] p-5">
        <div className="mb-2 text-xs text-[var(--muted)]">{q.topic} · obj {q.objectiveId}</div>
        <p className="text-base font-medium">{q.prompt}</p>
        {q.type === 'multi' && <p className="mt-1 text-xs text-[var(--muted)]">Select all that apply.</p>}
        <div className="mt-4 space-y-2">
          {order.map((ci) => {
            const isSel = selected.includes(ci)
            const isCorrect = correctSet.has(ci)
            return (
              <button key={ci} type="button"
                onClick={() => {
                  if (revealed) return
                  setSelected((prev) => q.type === 'multi' ? (prev.includes(ci) ? prev.filter((x) => x !== ci) : [...prev, ci]) : [ci])
                }}
                className={cn('block w-full rounded-lg border px-4 py-2.5 text-left text-sm transition-colors',
                  !revealed && 'hover:bg-[var(--panel-2)]',
                  revealed && isCorrect && 'border-emerald-500 bg-emerald-500/10',
                  revealed && isSel && !isCorrect && 'border-red-500 bg-red-500/10',
                  revealed && !isSel && !isCorrect && 'opacity-60')}
              >
                <span className="mr-2 font-mono text-xs text-[var(--muted)]">{String.fromCharCode(65 + order.indexOf(ci))}</span>
                {q.choices[ci]}
                {revealed && isCorrect && <span className="ml-2 text-emerald-500">✓</span>}
                {revealed && isSel && !isCorrect && <span className="ml-2 text-red-500">✗</span>}
              </button>
            )
          })}
        </div>
        {!revealed && <button type="button" onClick={submit} disabled={selected.length === 0} className="mt-4 min-h-11 rounded-lg bg-aws-500 px-4 py-2 text-sm font-semibold text-black disabled:opacity-40">Submit answer</button>}
        {revealed && (
          <div className="mt-4 space-y-3 border-t pt-4 text-sm">
            <div className={`font-bold ${allCorrect ? 'text-emerald-500' : 'text-red-500'}`}>{allCorrect ? 'Correct!' : 'Incorrect.'}</div>
            <p>{q.explanation}</p>
            <div className="text-xs text-[var(--muted)]">
              {q.choices.map((c, i) => <div key={i} className={cn(correctSet.has(i) && 'text-emerald-500')}><b>{String.fromCharCode(65 + i)}.</b> {c} — {q.choiceNotes[i]}</div>)}
            </div>
            <div className="text-xs text-[var(--muted)]">Source: <a className="underline" href={q.source.url} target="_blank" rel="noreferrer">{q.source.label} ↗</a> · verified {q.verifiedAt}</div>
            {lesson && <div className="text-xs">Related lesson: <Link className="text-az-400 underline" to={`/courses/${lesson.id}`}>{lesson.title}</Link></div>}
            <button type="button" onClick={onNext} className="min-h-11 rounded-lg bg-aws-500 px-4 py-2 text-sm font-semibold text-black">Next question →</button>
          </div>
        )}
      </div>
    </div>
  )
}

export function Practice() {
  const [cert, setCert] = useState<CertId | ''>('')
  const [mode, setMode] = useState<'all' | 'incorrect' | 'bookmarks' | 'high'>('all')
  const [idx, setIdx] = useState(0)
  const pool = useQuestionPool({ cert: cert || undefined, incorrectOnly: mode === 'incorrect', bookmarked: mode === 'bookmarks', highPriority: mode === 'high' })
  const order = useMemo(() => shuffle(pool.map((_, i) => i)), [pool])
  const q = pool[order[idx % Math.max(order.length, 1)]]
  if (!q) return <div className="p-6">No questions match this filter.</div>
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <label className="text-sm">Certification
          <select aria-label="Certification filter" value={cert} onChange={(e) => { setCert(e.target.value as CertId | ''); setIdx(0) }} className="ml-2 min-h-11 rounded-lg border bg-[var(--panel)] px-3 py-1.5 text-sm">
          <option value="">Both certifications</option><option value="aws">AWS CLF-C02</option><option value="azure">Azure AI-200</option>
          </select>
        </label>
        <label className="text-sm">Question set
        <select aria-label="Question set filter" value={mode} onChange={(e) => { setMode(e.target.value as typeof mode); setIdx(0) }} className="ml-2 min-h-11 rounded-lg border bg-[var(--panel)] px-3 py-1.5 text-sm">
          <option value="all">All questions</option><option value="incorrect">Incorrect only</option><option value="bookmarks">Bookmarked</option><option value="high">Must-know (high priority)</option>
        </select>
        </label>
        <span className="text-xs text-[var(--muted)]">{pool.length} questions</span>
      </div>
      <QuestionCard key={q.id + idx} q={q} index={idx % order.length} total={pool.length} onNext={() => setIdx((i) => i + 1)} />
    </div>
  )
}

export function Important() {
  const qs = useQuestionPool({ highPriority: true })
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-2xl font-bold">Must Know Before Your Exam</h1>
      <p className="text-sm text-[var(--muted)]">{qs.length} high-priority questions selected from the blueprint. These are original practice questions — not claimed to appear on the real exam.</p>
      <div className="space-y-3">
        {qs.map((q) => (
          <details key={q.id} className="rounded-lg border bg-[var(--panel)] p-4">
            <summary className="cursor-pointer text-sm font-medium">{q.prompt.slice(0, 120)}{q.prompt.length > 120 ? '…' : ''} <span className="text-xs text-[var(--muted)]">({q.cert.toUpperCase()} {q.domainId})</span></summary>
            <div className="mt-3 space-y-1 text-sm">
              {q.choices.map((c, i) => <div key={i} className={cn(q.answer.includes(i) && 'font-semibold text-emerald-500')}>{String.fromCharCode(65 + i)}. {c}</div>)}
              <p className="mt-2 text-xs text-[var(--muted)]">{q.explanation}</p>
            </div>
          </details>
        ))}
      </div>
    </div>
  )
}

export function Mistakes() {
  const p = useProgress()
  const wrongIds = [...new Set(p.attempts.filter((a) => !a.correct).map((a) => a.questionId))]
  const counts = new Map<string, number>()
  p.attempts.filter((a) => !a.correct).forEach((a) => counts.set(a.questionId, (counts.get(a.questionId) ?? 0) + 1))
  const sorted = wrongIds.sort((a, b) => (counts.get(b) ?? 0) - (counts.get(a) ?? 0))
  const qs = sorted.map((id) => ALL_QUESTIONS.find((q) => q.id === id)).filter(Boolean) as Question[]
  const mastered = p.attempts.filter((a) => a.correct && a.firstTry).length
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-2xl font-bold">Mistake Review</h1>
      <p className="text-sm text-[var(--muted)]">{qs.length} questions missed · {mastered} first-try correct answers logged. Spaced repetition: re-answer missed questions across sessions before they're considered mastered.</p>
      <Link to="/practice" className="inline-block rounded-lg bg-aws-500 px-4 py-2 text-sm font-semibold text-black">Practice incorrect only →</Link>
      <div className="space-y-2">
        {qs.map((q) => (
          <details key={q.id} className="rounded-lg border bg-[var(--panel)] p-4">
            <summary className="cursor-pointer text-sm font-medium">{q.prompt.slice(0, 110)}… <span className="text-xs text-red-400">missed ×{counts.get(q.id)}</span></summary>
            <div className="mt-3 text-sm">
              <div className="font-semibold text-emerald-500">Correct: {q.choices[q.answer[0]]}{q.answer.length > 1 ? ` (+${q.answer.length - 1} more)` : ''}</div>
              <p className="mt-1 text-xs text-[var(--muted)]">{q.explanation}</p>
            </div>
          </details>
        ))}
      </div>
    </div>
  )
}
