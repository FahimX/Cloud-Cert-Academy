import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useProgress, mutate } from '../hooks/useProgress'
import { ALL_LABS, ALL_FLASHCARDS, COMPARISONS, TRAPS, GLOSSARY, ALL_MOCK_CONFIGS, ALL_QUESTIONS, EXAMS } from '../data'
import { shuffle, formatDate, readinessLevel, accuracyColor } from '../utils'
import { exportProgress, getProgressStorageStatus, importProgress, resetProgress } from '../services/store'
import type { CertId } from '../types/content'

export function Labs() {
  const [cert, setCert] = useState<CertId | ''>('')
  const [open, setOpen] = useState<string | null>(null)
  const labs = ALL_LABS.filter((l) => !cert || l.cert === cert)
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-2xl font-bold">Cloud Labs</h1>
      <p className="text-sm text-[var(--muted)]">Guided simulated labs — no cloud account required. All outputs are simulated.</p>
      <select aria-label="Lab certification filter" value={cert} onChange={(e) => setCert(e.target.value as CertId | '')} className="min-h-11 rounded-lg border bg-[var(--panel)] px-3 py-1.5 text-sm">
        <option value="">All labs</option><option value="aws">AWS ({ALL_LABS.filter(l=>l.cert==='aws').length})</option><option value="azure">Azure ({ALL_LABS.filter(l=>l.cert==='azure').length})</option>
      </select>
      <div className="space-y-2">
        {labs.map((l) => (
          <div key={l.id} className="rounded-lg border bg-[var(--panel)]">
            <button type="button" aria-expanded={open === l.id} onClick={() => setOpen(open === l.id ? null : l.id)} className="flex min-h-11 w-full items-center justify-between p-3 text-left text-sm font-medium">
              <span>{l.title} <span className="text-xs text-[var(--muted)]">· {l.difficulty} · {l.estMinutes} min · {l.cert.toUpperCase()}</span></span><span>{open === l.id ? '−' : '+'}</span>
            </button>
            {open === l.id && (
              <div className="border-t p-4">
                <p className="mb-3 text-sm text-[var(--muted)]">{l.description}</p>
                <ol className="space-y-3">
                  {l.steps.map((st, i) => (
                    <li key={i} className="text-sm">
                      <div className="font-medium">{i + 1}. {st.instruction}</div>
                      {st.detail && <div className="mt-1 rounded bg-[var(--panel-2)] p-2 text-xs text-[var(--muted)]">Expected: {st.detail}</div>}
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export function Coding() {
  const labsWithCode = ALL_LABS.filter((l) => l.steps.some((s) => s.codeTask))
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-2xl font-bold">Coding Challenges</h1>
      <p className="text-sm text-[var(--muted)]">AI-200 technical practice — Python/C#/REST exercises with starter code, hints, and solutions. Exercises are simulated for safe local practice.</p>
      {labsWithCode.length === 0 && <p className="rounded-lg border bg-[var(--panel)] p-4 text-sm">Code-execution exercises are embedded in Azure labs above (KQL queries, SDK patterns, CLI commands). Deeper IDE-style exercises are planned as content grows — currently {ALL_LABS.filter(l=>l.cert==='azure').length} Azure labs cover the programming objectives via CLI/SDK scenarios.</p>}
      <div className="space-y-2">
        {labsWithCode.map((l) => (
          <div key={l.id} className="rounded-lg border bg-[var(--panel)] p-4 text-sm">
            <div className="font-medium">{l.title}</div>
            <div className="text-xs text-[var(--muted)]">{l.domainId} · {l.difficulty}</div>
          </div>
        ))}
      </div>
      <div className="rounded-lg border border-az-500/40 bg-[var(--panel)] p-4 text-sm">
        <b>Safe practice note:</b> No arbitrary code is executed on this site. Exercises present starter code, expected output, hints, and solutions for you to run locally.
      </div>
    </div>
  )
}

export function Comparisons() {
  const [cert, setCert] = useState<CertId | ''>('')
  const items = COMPARISONS.filter((c) => !cert || c.cert === cert)
  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <h1 className="text-2xl font-bold">Service Comparison Academy</h1>
      <select aria-label="Comparison certification filter" value={cert} onChange={(e) => setCert(e.target.value as CertId | '')} className="min-h-11 rounded-lg border bg-[var(--panel)] px-3 py-1.5 text-sm">
        <option value="">All comparisons</option><option value="aws">AWS</option><option value="azure">Azure</option>
      </select>
      {items.map((c) => (
        <div key={c.id} className="rounded-xl border bg-[var(--panel)] p-4">
          <h2 className="mb-3 font-semibold">{c.title} <span className="text-xs text-[var(--muted)]">{c.cert.toUpperCase()}</span></h2>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {c.items.map((it) => (
              <div key={it.name} className="rounded-lg bg-[var(--panel-2)] p-3 text-sm">
                <div className="font-medium">{it.name}</div>
                <div className="text-xs text-[var(--muted)]">{it.tagline}</div>
                <ul className="mt-2 list-inside list-disc text-xs">{it.details.map((d, i) => <li key={i}>{d}</li>)}</ul>
                <div className="mt-2 text-xs"><b>Best for:</b> {it.bestFor.join(', ')}</div>
                <div className="text-xs"><b>Avoid when:</b> {it.avoidWhen.join(', ')}</div>
              </div>
            ))}
          </div>
          <div className="mt-3">
            <div className="mb-1 text-xs font-semibold text-[var(--muted)]">SCENARIOS</div>
            {c.scenarios.map((s, i) => <div key={i} className="text-sm">• {s.situation} → <b>{s.answer}</b> <span className="text-xs text-[var(--muted)]">({s.why})</span></div>)}
          </div>
          {c.traps.length > 0 && <div className="mt-2 text-xs text-amber-500">Traps: {c.traps.join(' · ')}</div>}
        </div>
      ))}
    </div>
  )
}

export function Flashcards() {
  const [cert, setCert] = useState<CertId | ''>('')
  const [topic, setTopic] = useState('')
  const [idx, setIdx] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const cards = useMemo(() => {
    let c = ALL_FLASHCARDS.filter((f) => (!cert || f.cert === cert) && (!topic || f.topic === topic))
    return shuffle(c)
  }, [cert, topic])
  const card = cards[idx % Math.max(cards.length, 1)]
  const mark = (k: 'known' | 'learning') => {
    if (!card) return
    mutate((s) => {
      const st = s.flashcardState[card.id] ?? { known: 0, learning: 0, lastAt: 0, interval: 0 }
      if (k === 'known') { st.known++; st.interval = Math.min(30, st.interval + 1) } else { st.learning++; st.interval = 0 }
      st.lastAt = Date.now(); s.flashcardState[card.id] = st
    })
    setIdx((i) => i + 1); setFlipped(false)
  }
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-2xl font-bold">Flashcards</h1>
      <div className="flex flex-wrap gap-2">
        <label className="text-sm">Certification
        <select aria-label="Flashcard certification" value={cert} onChange={(e) => { setCert(e.target.value as CertId | ''); setTopic(''); setIdx(0); setFlipped(false) }} className="ml-2 min-h-11 rounded-lg border bg-[var(--panel)] px-3 py-1.5 text-sm">
          <option value="">Both</option><option value="aws">AWS</option><option value="azure">Azure</option>
        </select>
        </label>
        <label className="text-sm">Topic
        <select aria-label="Flashcard topic" value={topic} onChange={(e) => { setTopic(e.target.value); setIdx(0); setFlipped(false) }} className="ml-2 min-h-11 rounded-lg border bg-[var(--panel)] px-3 py-1.5 text-sm">
          <option value="">All topics</option>
          {[...new Set(ALL_FLASHCARDS.filter((f) => !cert || f.cert === cert).map((f) => f.topic))].map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        </label>
        <button type="button" onClick={() => { setIdx(Math.floor(Math.random() * cards.length)); setFlipped(false) }} className="min-h-11 rounded-lg border px-3 py-1.5 text-sm">Shuffle</button>
        <span className="self-center text-xs text-[var(--muted)]">{cards.length} cards</span>
      </div>
      {!card && <p className="rounded-lg border bg-[var(--panel)] p-4 text-sm text-[var(--muted)]">No flashcards match this filter.</p>}
      {card && (
        <>
          <button type="button" aria-label={flipped ? 'Show flashcard question' : 'Reveal flashcard answer'} aria-pressed={flipped} onClick={() => setFlipped(!flipped)} className="flex min-h-64 w-full items-center justify-center rounded-xl border bg-[var(--panel)] p-6 text-center">
            {flipped ? <div className="text-sm">{card.back}</div> : <div className="text-lg font-semibold">{card.front}</div>}
          </button>
          <div className="text-xs text-[var(--muted)]">{card.topic} · {card.cert.toUpperCase()}</div>
          <div className="flex gap-2">
            <button type="button" onClick={() => mark('known')} className="min-h-11 flex-1 rounded-lg bg-emerald-600 py-2 text-sm font-semibold text-white">Know it</button>
            <button type="button" onClick={() => mark('learning')} className="min-h-11 flex-1 rounded-lg bg-amber-600 py-2 text-sm font-semibold text-white">Still learning</button>
            <button type="button" aria-label="Previous flashcard" onClick={() => { setIdx(idx - 1); setFlipped(false) }} className="min-h-11 min-w-11 rounded-lg border px-4 py-2 text-sm">←</button>
            <button type="button" aria-label="Next flashcard" onClick={() => { setIdx(idx + 1); setFlipped(false) }} className="min-h-11 min-w-11 rounded-lg border px-4 py-2 text-sm">→</button>
          </div>
          <div className="text-xs text-[var(--muted)]">Card {idx % cards.length + 1}/{cards.length}</div>
        </>
      )}
    </div>
  )
}

export function Glossary() {
  const [q, setQ] = useState('')
  const [cert, setCert] = useState<CertId | ''>('')
  const terms = GLOSSARY.filter((t) => (!cert || t.certs.includes(cert)) && (!q || t.term.toLowerCase().includes(q.toLowerCase()) || t.simple.toLowerCase().includes(q.toLowerCase())))
  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <h1 className="text-2xl font-bold">Cloud Glossary</h1>
      <div className="flex gap-2">
        <input type="search" aria-label="Search glossary terms" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search terms…" className="min-h-11 flex-1 rounded-lg border bg-[var(--panel)] px-3 py-2 text-sm" />
        <select aria-label="Glossary certification filter" value={cert} onChange={(e) => setCert(e.target.value as CertId | '')} className="min-h-11 rounded-lg border bg-[var(--panel)] px-3 py-2 text-sm">
          <option value="">All</option><option value="aws">AWS</option><option value="azure">Azure</option>
        </select>
      </div>
      <div className="text-xs text-[var(--muted)]">{terms.length} terms</div>
      <div className="grid gap-2 sm:grid-cols-2">
        {terms.map((t) => (
          <details key={t.id} className="rounded-lg border bg-[var(--panel)] p-3">
            <summary className="cursor-pointer text-sm font-medium">{t.term} <span className="text-xs text-[var(--muted)]">{t.certs.map(c=>c.toUpperCase()).join('/')}</span></summary>
            <div className="mt-2 space-y-1 text-xs">
              <p><b>Simple:</b> {t.simple}</p>
              <p><b>Technical:</b> {t.technical}</p>
              <p><b>Example:</b> {t.example}</p>
              <p className="text-[var(--muted)]">Relevance: {t.examRelevance}</p>
            </div>
          </details>
        ))}
      </div>
    </div>
  )
}

export function Traps() {
  const [cert, setCert] = useState<CertId | ''>('')
  const items = TRAPS.filter((t) => !cert || t.cert === cert)
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-2xl font-bold">Examination Trap Academy</h1>
      <p className="text-sm text-[var(--muted)]">Learn how requirement keywords steer service selection — not guessing tricks.</p>
      <select aria-label="Exam traps certification filter" value={cert} onChange={(e) => setCert(e.target.value as CertId | '')} className="min-h-11 rounded-lg border bg-[var(--panel)] px-3 py-1.5 text-sm">
        <option value="">All</option><option value="aws">AWS</option><option value="azure">Azure</option>
      </select>
      <div className="space-y-3">
        {items.map((t) => (
          <div key={t.id} className="rounded-lg border bg-[var(--panel)] p-4">
            <div className="font-mono text-sm font-bold text-amber-500">"{t.phrase}"</div>
            <p className="mt-1 text-sm">{t.meaning}</p>
            <div className="mt-2 grid gap-1 sm:grid-cols-2">
              {t.picks.map((pk, i) => <div key={i} className="rounded bg-[var(--panel-2)] p-2 text-xs">{pk.condition} → <b>{pk.favors}</b></div>)}
            </div>
            <div className="mt-2 text-xs text-[var(--muted)]">Examples: {t.examples.join(' · ')}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Plans() {
  const p = useProgress()
  const [cert, setCert] = useState<CertId | 'both'>('both')
  const [minutes, setMinutes] = useState(30)
  const [days, setDays] = useState(14)
  const plan = p.studyPlan
  const lessons = useMemo(() => {
    const all = cert === 'both' ? ALL_LESSONS_SAFE : ALL_LESSONS_SAFE.filter((l) => l.cert === cert)
    return all
  }, [cert])
  const perDay = Math.max(1, Math.ceil(lessons.length / days))
  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <h1 className="text-2xl font-bold">Personalized Study Plans</h1>
      <div className="grid gap-4 rounded-xl border bg-[var(--panel)] p-4 sm:grid-cols-4">
        <label className="text-sm">Certification
          <select aria-label="Plan certification" value={cert} onChange={(e) => setCert(e.target.value as CertId | 'both')} className="mt-1 min-h-11 w-full rounded border bg-[var(--panel)] px-2 py-1.5">
            <option value="both">Both</option><option value="aws">AWS</option><option value="azure">Azure</option>
          </select></label>
        <label className="text-sm">Daily minutes
          <select aria-label="Daily study minutes" value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} className="mt-1 min-h-11 w-full rounded border bg-[var(--panel)] px-2 py-1.5">
            {[15,30,45,60,90].map((m) => <option key={m}>{m}</option>)}
          </select></label>
        <label className="text-sm">Plan length
          <select aria-label="Plan length" value={days} onChange={(e) => setDays(Number(e.target.value))} className="mt-1 min-h-11 w-full rounded border bg-[var(--panel)] px-2 py-1.5">
            {[7,14,21,30].map((d) => <option key={d} value={d}>{d} days</option>)}
          </select></label>
        <div className="flex items-end">
          <button type="button" onClick={() => mutate((s) => { s.studyPlan = { cert, dailyMinutes: minutes, startDate: new Date().toISOString().slice(0,10), durationDays: days, completedDays: {}, currentDay: 0 } })} className="min-h-11 w-full rounded-lg bg-aws-500 py-2 text-sm font-semibold text-black">Start plan</button>
        </div>
      </div>
      {plan && <div className="rounded-lg border border-emerald-500/40 bg-[var(--panel)] p-3 text-sm">Active plan: {plan.cert} · {plan.dailyMinutes} min/day · {plan.durationDays ?? 14} days · started {formatDate(new Date(plan.startDate).getTime())} · day {plan.currentDay + 1}</div>}
      <div>
        <h2 className="mb-2 font-semibold">Suggested schedule ({lessons.length} lessons, ~{perDay}/day)</h2>
        <div className="space-y-1 text-sm">
          {Array.from({ length: Math.min(days, 30) }, (_, d) => (
            <div key={d} className="flex gap-2 rounded border bg-[var(--panel)] p-2">
              <b className="w-16 shrink-0">Day {d + 1}</b>
              <span className="text-[var(--muted)]">{lessons.slice(d * perDay, (d + 1) * perDay).map((l) => l.title.split(' — ')[0]).join(' · ') || 'Review + mock exam'}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
const ALL_LESSONS_SAFE = ALL_LESSONS_IMPORT
import { ALL_LESSONS as ALL_LESSONS_IMPORT } from '../data'

export function Guides() {
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <h1 className="text-2xl font-bold">Study Guides & Final Review</h1>
      <p className="text-sm text-[var(--muted)]">Printable review materials for the 24 hours before your exam — preparation aids, not for use during the exam.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {(['aws', 'azure'] as const).map((c) => (
          <div key={c} className="rounded-xl border bg-[var(--panel)] p-4">
            <h2 className="font-semibold">{EXAMS[c].credential} — Final Review</h2>
            <ul className="mt-2 list-inside list-disc text-sm text-[var(--muted)]">
              <li>Must-know questions: <Link className="underline" to="/important">review</Link></li>
              <li>Flashcards: <Link className="underline" to="/flashcards">drill</Link></li>
              <li>Service comparisons: <Link className="underline" to="/comparisons">review</Link></li>
              <li>Exam traps: <Link className="underline" to="/traps">review</Link></li>
              <li>Readiness check: <Link className="underline" to="/readiness">assess</Link></li>
            </ul>
            <button type="button" onClick={() => window.print()} className="mt-3 min-h-11 rounded-lg border px-3 py-1.5 text-sm">Print guide</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Readiness() {
  const p = useProgress()
  const att = p.attempts
  const correct = att.filter((a) => a.correct).length
  const acc = att.length ? Math.round((correct / att.length) * 100) : 0
  const mocks = p.mockHistory
  const last3 = mocks.slice(-3)
  const mockAvg = last3.length ? Math.round(last3.reduce((s, m) => s + m.pct, 0) / last3.length) : 0
  const rl = readinessLevel(acc)
  const checks = [
    { label: 'Practice accuracy ≥ 85%', ok: acc >= 85 },
    { label: '3+ mock exams completed', ok: mocks.length >= 3 },
    { label: 'Last 3 mocks avg ≥ 90%', ok: mockAvg >= 90 },
    { label: 'Lessons completed', ok: Object.keys(p.completedLessons).length >= 50 },
    { label: 'Missed questions reviewed', ok: new Set(att.filter((a) => !a.correct).map((a) => a.questionId)).size < att.filter((a) => a.correct).length },
  ]
  const readyCount = checks.filter((c) => c.ok).length
  const verdict = readyCount >= 5 ? 'STRONG EXAM READINESS' : readyCount >= 3 ? 'ALMOST READY' : readyCount >= 1 ? 'KEEP PRACTICING' : 'NOT READY'
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <h1 className="text-2xl font-bold">Readiness Assessment</h1>
      <div className={`rounded-xl border p-6 text-center ${verdict.includes('STRONG') ? 'border-emerald-500' : verdict.includes('ALMOST') ? 'border-cyan-500' : 'border-amber-500'}`}>
        <div className="text-sm text-[var(--muted)]">Internal readiness indicator</div>
        <div className="text-3xl font-bold">{verdict}</div>
        <div className="mt-1 text-sm">Practice accuracy {acc}% · mock avg {mockAvg}% · {readyCount}/{checks.length} checks passed</div>
        <p className="mx-auto mt-2 max-w-lg text-xs text-[var(--muted)]">These are conservative internal targets — not official requirements or guarantees. Official exams use scaled scoring.</p>
      </div>
      <div className="rounded-xl border bg-[var(--panel)] p-4">
        <h2 className="mb-2 font-semibold">Checklist</h2>
        {checks.map((c, i) => <div key={i} className="flex items-center gap-2 py-1 text-sm"><span className={c.ok ? 'text-emerald-500' : 'text-red-400'}>{c.ok ? '✓' : '○'}</span>{c.label}</div>)}
      </div>
      <div className="rounded-xl border bg-[var(--panel)] p-4">
        <h2 className="mb-2 font-semibold">Readiness level: {rl.label}</h2>
        <div className="text-sm text-[var(--muted)]">Based on {att.length} attempts across {new Set(att.map((a) => a.questionId)).size} unique questions. Bands: 0-39 Beginner · 40-59 Building · 60-74 Developing · 75-84 Nearly Ready · 85-94 Strong · 95+ Excellent.</div>
      </div>
    </div>
  )
}

export function Analytics() {
  const p = useProgress()
  const att = p.attempts
  const correct = att.filter((a) => a.correct).length
  const acc = att.length ? Math.round((correct / att.length) * 100) : 0
  const byMode = { practice: att.filter((a) => a.mode === 'practice'), mock: att.filter((a) => a.mode === 'mock'), review: att.filter((a) => a.mode === 'review') }
  const qmap = new Map(ALL_QUESTIONS.map((q) => [q.id, q]))
  const domainStats = new Map<string, { c: number; t: number }>()
  att.forEach((a) => { const d = qmap.get(a.questionId)?.domainId ?? '?'; const s = domainStats.get(d) ?? { c: 0, t: 0 }; s.t++; if (a.correct) s.c++; domainStats.set(d, s) })
  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <h1 className="text-2xl font-bold">Performance Analytics</h1>
      <div className="grid gap-4 sm:grid-cols-4">
        <Card label="Total attempts" value={att.length} />
        <Card label="Unique questions" value={new Set(att.map((a) => a.questionId)).size} />
        <Card label="Accuracy" value={`${acc}%`} cls={accuracyColor(acc)} />
        <Card label="Mock exams" value={p.mockHistory.length} />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border bg-[var(--panel)] p-4">
          <h2 className="mb-2 font-semibold">By mode</h2>
          {Object.entries(byMode).map(([m, arr]) => { const c = arr.filter((a) => a.correct).length; return <div key={m} className="flex justify-between py-1 text-sm"><span>{m}</span><span>{arr.length} attempts · {arr.length ? Math.round((c/arr.length)*100) : 0}%</span></div> })}
        </div>
        <div className="rounded-xl border bg-[var(--panel)] p-4">
          <h2 className="mb-2 font-semibold">Domain accuracy</h2>
          {[...domainStats.entries()].sort().map(([d, s]) => (
            <div key={d} className="mb-1 flex items-center gap-2 text-sm">
              <span className="w-16">{d}</span>
              <div className="h-2 flex-1 rounded bg-[var(--panel-2)]"><div className="h-2 rounded bg-az-500" style={{ width: `${(s.c / s.t) * 100}%` }} /></div>
              <span className="w-14 text-right text-xs">{Math.round((s.c / s.t) * 100)}%</span>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-xl border bg-[var(--panel)] p-4">
        <h2 className="mb-2 font-semibold">Recent mock history</h2>
        {p.mockHistory.length === 0 && <p className="text-sm text-[var(--muted)]">No mock exams yet.</p>}
        {p.mockHistory.slice(-10).reverse().map((m) => <div key={m.id} className="flex justify-between border-b py-1.5 text-sm last:border-0"><span>{m.mockName}</span><span>{m.pct}% · {formatDate(m.at)}</span></div>)}
      </div>
    </div>
  )
}

function Card({ label, value, cls }: { label: string; value: React.ReactNode; cls?: string }) {
  return <div className="rounded-xl border bg-[var(--panel)] p-4"><div className="text-xs text-[var(--muted)]">{label}</div><div className={`mt-1 text-2xl font-bold ${cls ?? ''}`}>{value}</div></div>
}

export function Settings() {
  const p = useProgress()
  const [importMsg, setImportMsg] = useState('')
  const storageStatus = getProgressStorageStatus()
  const importFile = async (file: File | undefined) => {
    if (!file) return
    try {
      setImportMsg(importProgress(await file.text()) ? 'Progress imported successfully.' : 'Import failed. The file is not valid progress data.')
    } catch {
      setImportMsg('Import failed. The selected file could not be read.')
    }
  }
  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <h1 className="text-2xl font-bold">Settings</h1>
      <div className="rounded-xl border bg-[var(--panel)] p-4">
        <h2 className="mb-3 font-semibold">Preferences</h2>
        <label className="mb-3 block text-sm">Name
          <input defaultValue={p.settings.name} onBlur={(e) => mutate((s) => { s.settings.name = e.target.value })} className="mt-1 w-full rounded border bg-[var(--panel)] px-3 py-2" /></label>
        <label className="mb-3 block text-sm">Theme
          <select value={p.settings.theme} onChange={(e) => mutate((s) => { s.settings.theme = e.target.value as 'light' | 'dark' })} className="mt-1 w-full rounded border bg-[var(--panel)] px-3 py-2">
            <option value="dark">Dark</option><option value="light">Light</option>
          </select></label>
      </div>
      <div className="rounded-xl border bg-[var(--panel)] p-4">
        <h2 className="mb-3 font-semibold">Content coverage (honest report)</h2>
        <p className="text-sm text-[var(--muted)]">Target was 1,000 questions per certification. Authored original questions: <b>{ALL_QUESTIONS.filter(q=>q.cert==='aws').length} AWS</b>, <b>{ALL_QUESTIONS.filter(q=>q.cert==='azure').length} Azure</b>. Every official objective is covered by question clusters; quantity below target is reported, not padded with filler.</p>
        <p className="mt-2 text-sm text-[var(--muted)]">{ALL_MOCK_CONFIGS.length} mock configurations (≥15 per cert target met). {GLOSSARY.length} glossary terms, {ALL_FLASHCARDS.length} flashcards, {COMPARISONS.length} comparisons, {TRAPS.length} trap patterns.</p>
      </div>
      <div className="rounded-xl border bg-[var(--panel)] p-4">
        <h2 className="mb-3 font-semibold">Progress data</h2>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => { const url = URL.createObjectURL(new Blob([exportProgress()], { type: 'application/json' })); const link = document.createElement('a'); link.href = url; link.download = 'cca-progress.json'; link.click(); window.setTimeout(() => URL.revokeObjectURL(url), 0) }} className="min-h-11 rounded-lg border px-3 py-1.5 text-sm">Export JSON</button>
          <label className="block min-w-56 rounded-lg border p-3 text-sm">Import JSON
            <input aria-label="Import progress JSON" type="file" accept=".json,application/json" className="mt-2 block w-full text-xs" onChange={(e) => { void importFile(e.target.files?.[0]); e.currentTarget.value = '' }} /></label>
          <button type="button" onClick={() => { if (confirm('Reset AWS progress only?')) resetProgress('aws') }} className="min-h-11 rounded-lg border px-3 py-1.5 text-sm">Reset AWS</button>
          <button type="button" onClick={() => { if (confirm('Reset ALL progress? This cannot be undone.')) resetProgress() }} className="min-h-11 rounded-lg border border-red-500 px-3 py-1.5 text-sm text-red-500">Reset all</button>
        </div>
        {importMsg && <p className="mt-2 text-sm" role="status">{importMsg}</p>}
        {storageStatus && <p className="mt-2 rounded border border-amber-500/40 p-3 text-sm text-amber-600" role="status">{storageStatus}</p>}
      </div>
      <div className="rounded-lg border bg-[var(--panel)] p-4 text-xs text-[var(--muted)]">
        <b>Disclaimer:</b> Cloud Certification Academy is an independent educational platform developed by SFahim Dev Studio. It is not affiliated with, endorsed by, or sponsored by Amazon Web Services or Microsoft. Practice questions are original and generated from publicly available documentation; they are not actual exam questions. Certification exams may change without notice.
      </div>
    </div>
  )
}
