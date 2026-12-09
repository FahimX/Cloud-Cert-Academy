import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useProgress, mutate } from '../hooks/useProgress'
import { ALL_QUESTIONS, ALL_MOCK_CONFIGS } from '../data'
import type { MockConfig, Question } from '../types/content'
import { shuffle, formatTime } from '../utils'
import { cn } from '../utils'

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

function buildExamQuestions(cfg: MockConfig): Question[] {
  let pool = ALL_QUESTIONS.filter((q) => q.cert === cfg.cert && q.verified !== false)
  if (cfg.domainFilter?.length) pool = pool.filter((q) => cfg.domainFilter!.includes(q.domainId))
  if (cfg.difficultyFilter?.length) pool = pool.filter((q) => cfg.difficultyFilter!.includes(q.difficulty))
  if (cfg.unseenOnly) {
    const seen = new Set(useProgressSafe().attempts.map((a) => a.questionId))
    const unseen = pool.filter((q) => !seen.has(q.id))
    if (unseen.length >= (cfg.questionCount ?? 40)) pool = unseen
  }
  // domain-weighted sampling
  const target = cfg.questionCount ?? 50
  const byDomain = new Map<string, Question[]>()
  pool.forEach((q) => { if (!byDomain.has(q.domainId)) byDomain.set(q.domainId, []); byDomain.get(q.domainId)!.push(q) })
  const picked: Question[] = []
  const domains = [...byDomain.keys()]
  while (picked.length < target && domains.length) {
    for (const d of domains) {
      const arr = byDomain.get(d)!
      if (arr.length && picked.length < target) picked.push(arr.splice(Math.floor(Math.random() * arr.length), 1)[0])
    }
    if (domains.every((d) => byDomain.get(d)!.length === 0)) break
  }
  return shuffle(picked)
}

// answers must map to shuffled choices — rebuild properly
function remap(q: Question): Question {
  const order = shuffle(q.choices.map((_, i) => i))
  const newChoices = order.map((i) => q.choices[i])
  const newAnswer = q.answer.map((ai) => order.indexOf(ai)).sort((a, b) => a - b)
  const newNotes = order.map((i) => q.choiceNotes[i])
  return { ...q, choices: newChoices, choiceNotes: newNotes, answer: newAnswer }
}

function useProgressSafe() { return useProgress() }

export function ExamRunner() {
  const { id } = useParams()
  const cfg = ALL_MOCK_CONFIGS.find((m) => m.id === id)
  const [qs, setQs] = useState<Question[] | null>(null)
  const [answers, setAnswers] = useState<Record<string, number[]>>({})
  const [flagged, setFlagged] = useState<Set<string>>(new Set())
  const [idx, setIdx] = useState(0)
  const [secLeft, setSecLeft] = useState(0)
  const [done, setDone] = useState(false)
  const [result, setResult] = useState<ReturnType<typeof computeResult> | null>(null)
  const startRef = useRef(Date.now())

  useEffect(() => {
    if (!cfg || qs) return
    const built = buildExamQuestions(cfg).map(remap)
    setQs(built)
    setSecLeft((cfg.timeLimitMin ?? 90) * 60)
    startRef.current = Date.now()
  }, [cfg, qs])

  useEffect(() => {
    if (!qs || done) return
    const t = setInterval(() => setSecLeft((s) => {
      if (s <= 1) { finish(); return 0 }
      return s - 1
    }), 1000)
    return () => clearInterval(t)
  }, [qs, done])

  if (!cfg) return <div>Exam config not found.</div>
  if (!qs) return <div className="p-6">Building exam…</div>

  const q = qs[idx]
  const finish = () => {
    if (done) return
    setDone(true)
    const r = computeResult(cfg, qs, answers, flagged, startRef.current)
    setResult(r)
    mutate((s) => {
      s.mockHistory.push(r)
      Object.entries(answers).forEach(([qid, sel]) => {
        const qq = qs.find((x) => x.id === qid)!
        const ok = sel.length === qq.answer.length && sel.every((i) => qq.answer.includes(i))
        s.attempts.push({ questionId: qid, cert: cfg.cert, correct: ok, firstTry: !s.attempts.some((a) => a.questionId === qid && a.correct), timeMs: 0, at: Date.now(), mode: 'mock', mockId: cfg.id, selected: sel })
      })
    })
  }

  if (done && result) return <ExamReview cfg={cfg} result={result} qs={qs} answers={answers} onRetake={() => { setQs(null); setAnswers({}); setFlagged(new Set()); setIdx(0); setDone(false); setResult(null) }} />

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
        <div className={cn('font-mono text-lg font-bold', secLeft < 300 && 'text-red-500')}>{formatTime(secLeft)}</div>
      </div>
      <div className="mb-3 h-1.5 rounded bg-[var(--panel-2)]"><div className="h-1.5 rounded bg-aws-500" style={{ width: `${((idx + 1) / qs.length) * 100}%` }} /></div>
      <div className="grid gap-4 lg:grid-cols-[1fr_200px]">
        <div className="rounded-xl border bg-[var(--panel)] p-5">
          <div className="mb-2 text-xs text-[var(--muted)]">Question {idx + 1}/{qs.length} · {q.domainId} · {q.difficulty}</div>
          <p className="font-medium">{q.prompt}</p>
          {q.answer.length > 1 && <p className="mt-1 text-xs text-[var(--muted)]">Multiple response — select all that apply.</p>}
          <div className="mt-4 space-y-2">
            {q.choices.map((c, i) => (
              <button key={i} onClick={() => toggle(i)} className={cn('block w-full rounded-lg border px-4 py-2.5 text-left text-sm', sel.includes(i) ? 'border-aws-500 bg-aws-500/10' : 'hover:bg-[var(--panel-2)]')}>
                <span className="mr-2 font-mono text-xs text-[var(--muted)]">{String.fromCharCode(65 + i)}</span>{c}
              </button>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <button disabled={idx === 0} onClick={() => setIdx(idx - 1)} className="rounded-lg border px-3 py-1.5 text-sm disabled:opacity-40">← Prev</button>
            <button onClick={() => setIdx(Math.min(idx + 1, qs.length - 1))} className="rounded-lg border px-3 py-1.5 text-sm">Next →</button>
            <button onClick={() => setFlagged((f) => { const n = new Set(f); n.has(q.id) ? n.delete(q.id) : n.add(q.id); return n })} className={cn('rounded-lg border px-3 py-1.5 text-sm', flagged.has(q.id) && 'border-amber-500 text-amber-500')}>⚑</button>
            <div className="flex-1" />
            <button onClick={() => { if (confirm('Submit exam? Unanswered count as incorrect.')) finish() }} className="rounded-lg bg-emerald-600 px-4 py-1.5 text-sm font-semibold text-white">Submit</button>
          </div>
        </div>
        <div className="rounded-xl border bg-[var(--panel)] p-3">
          <div className="mb-2 text-xs font-semibold">Navigation</div>
          <div className="grid grid-cols-5 gap-1">
            {qs.map((qq, i) => {
              const a = answers[qq.id]
              return <button key={qq.id} onClick={() => setIdx(i)} className={cn('h-7 rounded text-[10px]',
                i === idx ? 'ring-2 ring-aws-500' : '',
                a?.length ? 'bg-aws-500/20' : 'bg-[var(--panel-2)]',
                flagged.has(qq.id) && 'outline outline-1 outline-amber-500')}>{i + 1}</button>
            })}
          </div>
          <div className="mt-2 text-[10px] text-[var(--muted)]">■ answered · □ unanswered · ⚑ flagged</div>
        </div>
      </div>
    </div>
  )
}

function computeResult(cfg: MockConfig, qs: Question[], answers: Record<string, number[]>, flagged: Set<string>, start: number) {
  let correct = 0, unanswered = 0
  const domainScores: Record<string, { correct: number; total: number }> = {}
  qs.forEach((q) => {
    const sel = answers[q.id] ?? []
    const ok = sel.length === q.answer.length && sel.every((i) => q.answer.includes(i))
    if (!sel.length) unanswered++
    else if (ok) correct++
    domainScores[q.domainId] = domainScores[q.domainId] ?? { correct: 0, total: 0 }
    domainScores[q.domainId].total++
    if (ok) domainScores[q.domainId].correct++
  })
  return {
    id: `mock-${Date.now()}`, cert: cfg.cert, mockId: cfg.id, mockName: cfg.name, at: Date.now(),
    durationSec: Math.round((Date.now() - start) / 1000), timeLimitSec: (cfg.timeLimitMin ?? 90) * 60,
    total: qs.length, correct, unanswered,
    answers: Object.fromEntries(Object.entries(answers)), flagged: [...flagged],
    domainScores, pct: Math.round((correct / qs.length) * 100),
  }
}

type Result = ReturnType<typeof computeResult>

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
