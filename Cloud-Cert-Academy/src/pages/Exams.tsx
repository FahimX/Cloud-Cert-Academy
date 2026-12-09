import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useProgress, mutate } from '../hooks/useProgress'
import { ALL_MOCK_CONFIGS } from '../data'
import type { MockConfig, Question } from '../types/content'
import { formatTime } from '../utils'
import { cn } from '../utils'
import { buildExamQuestions, computeExamResult, remapExamQuestion } from '../utils/exams'

export function ExamList() {
  const p = useProgress()
  const groups = { aws: ALL_MOCK_CONFIGS.filter((m) => m.cert === 'aws'), azure: ALL_MOCK_CONFIGS.filter((m) => m.cert === 'azure') }
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Mock Examinations</h1>
        <p className="text-sm text-[var(--muted)]">Full-length simulated exams matching verified formats. Practice % is internal — official exams use scaled scoring (pass 700/1000).</p>
      </div>
      {(['aws', 'azure'] as const).map((c) => (
        <div key={c}>
          <h2 className={`mb-2 font-semibold ${c === 'aws' ? 'text-aws-500' : 'text-az-500'}`}>{c === 'aws' ? 'AWS CLF-C02' : 'Azure AI-200'} — {groups[c].length} configurations</h2>
          <div className="grid gap-2 sm:grid-cols-2">
            {groups[c].map((m) => {
              const hist = p.mockHistory.filter((h) => h.mockId === m.id)
              const best = hist.length ? Math.max(...hist.map((h) => h.pct)) : null
              return (
                <Link key={m.id} to={`/exams/${m.id}`} className="rounded-lg border bg-[var(--panel)] p-3 hover:bg-[var(--panel-2)]">
                  <div className="text-sm font-medium">{m.name}</div>
                  <div className="text-xs text-[var(--muted)]">{m.description} · {m.questionCount ?? 'bank'} q · {m.timeLimitMin ?? 90} min{m.unseenOnly ? ' · unseen questions' : ''}</div>
                  {best !== null && <div className="mt-1 text-xs">Best: {best}% · attempts: {hist.length}</div>}
                </Link>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

export function ExamRunner() {
  const { id } = useParams()
  const progress = useProgress()
  const cfg = ALL_MOCK_CONFIGS.find((m) => m.id === id)
  const [qs, setQs] = useState<Question[] | null>(null)
  const [answers, setAnswers] = useState<Record<string, number[]>>({})
  const [flagged, setFlagged] = useState<Set<string>>(new Set())
  const [idx, setIdx] = useState(0)
  const [secLeft, setSecLeft] = useState(0)
  const [done, setDone] = useState(false)
  const [result, setResult] = useState<ReturnType<typeof computeExamResult> | null>(null)
  const [run, setRun] = useState(0)
  const startRef = useRef(0)
  const doneRef = useRef(false)
  const answersRef = useRef(answers)
  const flaggedRef = useRef(flagged)
  const questionsRef = useRef(qs)
  const attemptsRef = useRef(progress.attempts)
  useEffect(() => {
    answersRef.current = answers
    flaggedRef.current = flagged
    questionsRef.current = qs
    attemptsRef.current = progress.attempts
  }, [answers, flagged, qs, progress.attempts])

  useEffect(() => {
    if (!cfg) return
    const built = buildExamQuestions(cfg, attemptsRef.current).map(remapExamQuestion)
    setQs(built)
    setSecLeft((cfg.timeLimitMin ?? 90) * 60)
    startRef.current = Date.now()
    doneRef.current = false
  }, [cfg, run])

  const finish = useCallback(() => {
    const currentQuestions = questionsRef.current
    if (!cfg || !currentQuestions || doneRef.current) return
    doneRef.current = true
    const currentAnswers = answersRef.current
    const currentFlagged = flaggedRef.current
    setDone(true)
    const r = computeExamResult(cfg, currentQuestions, currentAnswers, currentFlagged, startRef.current)
    setResult(r)
    mutate((s) => {
      s.mockHistory.push(r)
      Object.entries(currentAnswers).forEach(([qid, selected]) => {
        const question = currentQuestions.find((item) => item.id === qid)
        if (!question) return
        const correct = selected.length === question.answer.length && selected.every((choice) => question.answer.includes(choice))
        s.attempts.push({
          questionId: qid,
          cert: cfg.cert,
          correct,
          firstTry: !s.attempts.some((attempt) => attempt.questionId === qid && attempt.correct),
          timeMs: 0,
          at: Date.now(),
          mode: 'mock',
          mockId: cfg.id,
          selected,
        })
      })
    })
  }, [cfg])

  useEffect(() => {
    if (!qs?.length || done) return
    const t = setInterval(() => setSecLeft((seconds) => Math.max(0, seconds - 1)), 1000)
    return () => clearInterval(t)
  }, [qs, done])

  useEffect(() => {
    if (qs?.length && !done && secLeft === 0) finish()
  }, [qs, done, secLeft, finish])

  if (!cfg) return <div>Exam config not found.</div>
  if (!qs) return <div className="p-6">Building exam…</div>
  if (qs.length === 0) return <div className="rounded-lg border bg-[var(--panel)] p-6 text-sm" role="status">No eligible questions are available for this exam configuration.</div>

  const q = qs[idx]
  if (done && result) return <ExamReview cfg={cfg} result={result} qs={qs} answers={answers} onRetake={() => {
    setQs(null)
    setAnswers({})
    setFlagged(new Set())
    setIdx(0)
    setDone(false)
    doneRef.current = false
    setResult(null)
    setRun((current) => current + 1)
  }} />

  const sel = answers[q.id] ?? []
  const toggle = (ci: number) => {
    setAnswers((prev) => {
      const cur = prev[q.id] ?? []
      const next = q.type === 'multi' || q.answer.length > 1
        ? (cur.includes(ci) ? cur.filter((x) => x !== ci) : [...cur, ci].sort())
        : [ci]
      return { ...prev, [q.id]: next }
    })
  }

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-3 flex items-center justify-between">
        <div className="text-sm font-semibold">{cfg.name}</div>
        <div className={cn('font-mono text-lg font-bold', secLeft < 300 && 'text-red-500')} role="timer" aria-label="Time remaining">{formatTime(secLeft)}</div>
      </div>
      <div className="mb-3 h-1.5 rounded bg-[var(--panel-2)]" role="progressbar" aria-label="Exam progress" aria-valuemin={1} aria-valuemax={qs.length} aria-valuenow={idx + 1}><div className="h-1.5 rounded bg-aws-500" style={{ width: `${((idx + 1) / qs.length) * 100}%` }} /></div>
      <div className="grid gap-4 lg:grid-cols-[1fr_200px]">
        <div className="rounded-xl border bg-[var(--panel)] p-5">
          <div className="mb-2 text-xs text-[var(--muted)]">Question {idx + 1}/{qs.length} · {q.domainId} · {q.difficulty}</div>
          <p className="font-medium">{q.prompt}</p>
          {q.answer.length > 1 && <p className="mt-1 text-xs text-[var(--muted)]">Multiple response — select all that apply.</p>}
          <div className="mt-4 space-y-2">
            {q.choices.map((c, i) => (
              <button key={i} type="button" aria-pressed={sel.includes(i)} onClick={() => toggle(i)} className={cn('block min-h-11 w-full rounded-lg border px-4 py-2.5 text-left text-sm', sel.includes(i) ? 'border-aws-500 bg-aws-500/10' : 'hover:bg-[var(--panel-2)]')}>
                <span className="mr-2 font-mono text-xs text-[var(--muted)]">{String.fromCharCode(65 + i)}</span>{c}
              </button>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <button type="button" disabled={idx === 0} onClick={() => setIdx(idx - 1)} className="min-h-11 rounded-lg border px-3 py-1.5 text-sm disabled:opacity-40">← Prev</button>
            <button type="button" onClick={() => setIdx(Math.min(idx + 1, qs.length - 1))} className="min-h-11 rounded-lg border px-3 py-1.5 text-sm">Next →</button>
            <button type="button" aria-label={flagged.has(q.id) ? 'Unflag question' : 'Flag question'} aria-pressed={flagged.has(q.id)} onClick={() => setFlagged((current) => {
              const next = new Set(current)
              if (next.has(q.id)) next.delete(q.id)
              else next.add(q.id)
              return next
            })} className={cn('min-h-11 min-w-11 rounded-lg border px-3 py-1.5 text-sm', flagged.has(q.id) && 'border-amber-500 text-amber-500')}>⚑</button>
            <div className="flex-1" />
            <button type="button" onClick={() => { if (confirm('Submit exam? Unanswered count as incorrect.')) finish() }} className="min-h-11 rounded-lg bg-emerald-600 px-4 py-1.5 text-sm font-semibold text-white">Submit</button>
          </div>
        </div>
        <div className="rounded-xl border bg-[var(--panel)] p-3">
          <div className="mb-2 text-xs font-semibold">Navigation</div>
          <div className="grid grid-cols-5 gap-1">
            {qs.map((question, i) => {
              const answer = answers[question.id]
              return <button key={question.id} type="button" aria-label={`Go to question ${i + 1}${answer?.length ? ', answered' : ', unanswered'}${flagged.has(question.id) ? ', flagged' : ''}`} aria-current={i === idx ? 'step' : undefined} onClick={() => setIdx(i)} className={cn('min-h-11 rounded text-xs',
                i === idx ? 'ring-2 ring-aws-500' : '',
                answer?.length ? 'bg-aws-500/20' : 'bg-[var(--panel-2)]',
                flagged.has(question.id) && 'outline outline-1 outline-amber-500')}>{i + 1}</button>
            })}
          </div>
          <div className="mt-2 text-[10px] text-[var(--muted)]">■ answered · □ unanswered · ⚑ flagged</div>
        </div>
      </div>
    </div>
  )
}

type Result = ReturnType<typeof computeExamResult>

function ExamReview({ cfg, result, qs, answers, onRetake }: { cfg: MockConfig; result: Result; qs: Question[]; answers: Record<string, number[]>; onRetake: () => void }) {
  const [showAll, setShowAll] = useState(false)
  const incorrect = qs.filter((q) => { const s = answers[q.id] ?? []; return !(s.length === q.answer.length && s.every((i) => q.answer.includes(i))) })
  const domains = Object.entries(result.domainScores).sort((a, b) => (a[1].correct / a[1].total) - (b[1].correct / b[1].total))
  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="rounded-xl border bg-[var(--panel)] p-6 text-center">
        <div className="text-sm text-[var(--muted)]">{cfg.name} — practice score</div>
        <div className="my-2 text-5xl font-bold">{result.pct}%</div>
        <div className="text-sm text-[var(--muted)]">{result.correct}/{result.total} correct · {result.unanswered} unanswered · {formatTime(result.durationSec)} used</div>
        <p className="mx-auto mt-3 max-w-xl text-xs text-[var(--muted)]">Practice percentage is internal only — the real exam reports a scaled score (100–1000, pass 700). Aim for ≥90% here for readiness.</p>
        <button onClick={onRetake} className="mt-4 rounded-lg bg-aws-500 px-4 py-2 text-sm font-semibold text-black">Retake</button>
      </div>
      <div className="rounded-xl border bg-[var(--panel)] p-4">
        <h2 className="mb-2 font-semibold">Performance by domain</h2>
        {domains.map(([d, s]) => (
          <div key={d} className="mb-1 flex items-center gap-3 text-sm">
            <span className="w-40">{d}</span>
            <div className="h-2 flex-1 rounded bg-[var(--panel-2)]"><div className="h-2 rounded bg-aws-500" style={{ width: `${(s.correct / s.total) * 100}%` }} /></div>
            <span className="w-16 text-right text-xs">{s.correct}/{s.total}</span>
          </div>
        ))}
      </div>
      <div className="rounded-xl border bg-[var(--panel)] p-4">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="font-semibold">Review ({incorrect.length} to review)</h2>
          <button onClick={() => setShowAll(!showAll)} className="text-sm text-az-400">{showAll ? 'Hide' : 'Show all'}</button>
        </div>
        {(showAll ? qs : incorrect).map((q) => {
          const sel = answers[q.id] ?? []
          const ok = sel.length === q.answer.length && sel.every((i) => q.answer.includes(i))
          return (
            <details key={q.id} className="mb-2 rounded-lg border p-3 text-sm">
              <summary className="cursor-pointer font-medium">{q.prompt.slice(0, 100)}… <span className={ok ? 'text-emerald-500' : 'text-red-400'}>{ok ? '✓' : '✗'}</span></summary>
              <div className="mt-2 space-y-1 text-xs">
                {q.choices.map((c, i) => <div key={i} className={cn(q.answer.includes(i) && 'font-semibold text-emerald-500')}>{String.fromCharCode(65 + i)}. {c}</div>)}
                <p className="mt-1 text-[var(--muted)]">{q.explanation}</p>
                <p className="text-[var(--muted)]">Source: <a className="underline" href={q.source.url} target="_blank" rel="noreferrer">{q.source.label}</a></p>
              </div>
            </details>
          )
        })}
      </div>
      <Link to="/readiness" className="inline-block rounded-lg border px-4 py-2 text-sm">Check readiness →</Link>
    </div>
  )
}
