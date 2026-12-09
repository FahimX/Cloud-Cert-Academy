import { Link } from 'react-router-dom'
import { useParams } from 'react-router-dom'
import { useProgress, mutate } from '../hooks/useProgress'
import { stats, EXAMS, DOMAINS, ALL_DOMAINS, ALL_LESSONS, ALL_QUESTIONS } from '../data'
import { ALL_LABS } from '../data'
import type { CertId } from '../types/content'
import { accuracyColor, readinessLevel } from '../utils'

const CERT_NAME = { aws: 'AWS Cloud Practitioner (CLF-C02)', azure: 'Azure AI-200' } as const
const CERT_COLOR = { aws: 'text-aws-500', azure: 'text-az-500' } as const

export function Dashboard() {
  const p = useProgress()
  const att = p.attempts
  const correct = att.filter((a) => a.correct).length
  const acc = att.length ? Math.round((correct / att.length) * 100) : 0
  const rl = readinessLevel(acc)
  const lessonsDone = Object.keys(p.completedLessons).length
  const mocks = p.mockHistory
  const lastMock = mocks[mocks.length - 1]
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-[var(--muted)]">Welcome back{p.settings.name ? `, ${p.settings.name}` : ''}. Independent certification prep — not affiliated with AWS or Microsoft.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card label="Questions attempted" value={att.length} sub={`${new Set(att.map((a) => a.questionId)).size} unique`} />
        <Card label="Accuracy" value={`${acc}%`} sub={rl.label} cls={accuracyColor(acc)} />
        <Card label="Lessons completed" value={`${lessonsDone}/${ALL_LESSONS.length}`} />
        <Card label="Mock exams" value={mocks.length} sub={lastMock ? `Last: ${lastMock.pct}%` : 'None yet'} />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border bg-[var(--panel)] p-4">
          <h2 className="mb-3 font-semibold">Certification tracks</h2>
          <div className="space-y-3">
            {(['aws', 'azure'] as const).map((c) => (
              <Link key={c} to={`/${c}`} className="flex items-center justify-between rounded-lg border p-3 hover:bg-[var(--panel-2)]">
                <div>
                  <div className={`font-semibold ${CERT_COLOR[c]}`}>{CERT_NAME[c]}</div>
                  <div className="text-xs text-[var(--muted)]">{stats.questions[c]} questions · {stats.lessons[c]} lessons · {stats.labs[c]} labs · verified 2026-12-07</div>
                </div>
                <span className="text-sm text-[var(--muted)]">→</span>
              </Link>
            ))}
          </div>
        </div>
        <div className="rounded-xl border bg-[var(--panel)] p-4">
          <h2 className="mb-3 font-semibold">Exam facts (verified)</h2>
          <ul className="space-y-2 text-sm">
            <li><b>AWS CLF-C02:</b> 65 questions (50 scored + 15 unscored), 90 min, scaled 100–1000, pass 700. Compensatory scoring.</li>
            <li><b>Azure AI-200:</b> 120 min, ~40–60 questions (count unpublished), scaled 700/1000 pass. Replaces retired AZ-204.</li>
            <li className="text-[var(--muted)]">Content coverage: {coverageLine()}</li>
          </ul>
          <div className="mt-4 flex gap-2">
            <Link to="/practice" className="rounded-lg bg-aws-500 px-3 py-1.5 text-sm font-semibold text-black">Start practicing</Link>
            <Link to="/exams" className="rounded-lg border px-3 py-1.5 text-sm">Mock exams</Link>
          </div>
        </div>
      </div>
      <DomainBreakdown attempts={att} />
    </div>
  )
}

function coverageLine() {
  return `${stats.questions.aws}/${stats.questions.azure} questions authored vs 1000-question target per cert — see Settings → Coverage.`
}

function Card({ label, value, sub, cls }: { label: string; value: React.ReactNode; sub?: string; cls?: string }) {
  return (
    <div className="rounded-xl border bg-[var(--panel)] p-4">
      <div className="text-xs text-[var(--muted)]">{label}</div>
      <div className={`mt-1 text-2xl font-bold ${cls ?? ''}`}>{value}</div>
      {sub && <div className="mt-1 text-xs text-[var(--muted)]">{sub}</div>}
    </div>
  )
}

function DomainBreakdown({ attempts }: { attempts: { questionId: string; cert: CertId; correct: boolean }[] }) {
  const qmap = new Map(ALL_QUESTIONS.map((q) => [q.id, q]))
  const rows = ALL_DOMAINS.map((d) => {
    const qs = ALL_QUESTIONS.filter((q) => q.domainId === d.id)
    const att = attempts.filter((a) => qmap.get(a.questionId)?.domainId === d.id)
    const c = att.filter((a) => a.correct).length
    return { name: `${d.id} ${d.name}`, total: qs.length, att: att.length, pct: att.length ? Math.round((c / att.length) * 100) : null }
  })
  return (
    <div className="rounded-xl border bg-[var(--panel)] p-4">
      <h2 className="mb-3 font-semibold">Domain mastery</h2>
      <div className="grid gap-2 sm:grid-cols-2">
        {rows.map((r) => (
          <div key={r.name} className="flex items-center gap-3 text-sm">
            <div className="w-44 truncate text-[var(--muted)]">{r.name}</div>
            <div className="h-2 flex-1 rounded bg-[var(--panel-2)]">
              <div className="h-2 rounded bg-aws-500" style={{ width: `${r.pct ?? 0}%` }} />
            </div>
            <div className="w-16 text-right text-xs">{r.pct === null ? `${r.total} q` : `${r.pct}% (${r.att})`}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Track({ cert }: { cert: CertId }) {
  const exam = EXAMS[cert]
  const domains = DOMAINS[cert]
  const lessons = ALL_LESSONS.filter((l) => l.cert === cert)
  const labs = ALL_LABS.filter((l) => l.cert === cert)
  const qs = ALL_QUESTIONS.filter((q) => q.cert === cert)
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="rounded-xl border bg-[var(--panel)] p-5">
        <div className={`text-sm font-semibold ${CERT_COLOR[cert]}`}>{exam.credential}</div>
        <h1 className="mt-1 text-2xl font-bold">{CERT_NAME[cert]}</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">{exam.notes[0]}</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-4">
          <Stat label="Duration" value={`${exam.durationMin} min`} />
          <Stat label="Questions" value={exam.questionRange ?? `${exam.questionCount}`} />
          <Stat label="Pass mark" value={`${exam.passingScore}/${exam.scaleMax} scaled`} />
          <Stat label="Verified" value={exam.verifiedAt} />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link to="/practice" className="rounded-lg bg-aws-500 px-3 py-1.5 text-sm font-semibold text-black">Practice</Link>
          <Link to="/exams" className="rounded-lg border px-3 py-1.5 text-sm">Mock exams</Link>
          <Link to={`/courses?cert=${cert}`} className="rounded-lg border px-3 py-1.5 text-sm">Courses</Link>
          <a href={exam.officialUrl} target="_blank" rel="noreferrer" className="rounded-lg border px-3 py-1.5 text-sm">Official page ↗</a>
        </div>
      </div>
      <div>
        <h2 className="mb-2 font-semibold">Exam domains</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {domains.map((d) => (
            <div key={d.id} className="rounded-lg border bg-[var(--panel)] p-3 text-sm">
              <div className="flex justify-between font-medium"><span>{d.name}</span><span className="text-[var(--muted)]">{d.weight}%</span></div>
              <ul className="mt-1 list-inside list-disc text-xs text-[var(--muted)]">
                {d.taskStatements.slice(0, 3).map((t) => <li key={t.id}>{t.text}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <Link to={`/courses?cert=${cert}`} className="rounded-xl border bg-[var(--panel)] p-4 hover:bg-[var(--panel-2)]"><div className="text-2xl font-bold">{lessons.length}</div><div className="text-sm text-[var(--muted)]">Lessons</div></Link>
        <Link to="/labs" className="rounded-xl border bg-[var(--panel)] p-4 hover:bg-[var(--panel-2)]"><div className="text-2xl font-bold">{labs.length}</div><div className="text-sm text-[var(--muted)]">Labs</div></Link>
        <Link to="/practice" className="rounded-xl border bg-[var(--panel)] p-4 hover:bg-[var(--panel-2)]"><div className="text-2xl font-bold">{qs.length}</div><div className="text-sm text-[var(--muted)]">Practice questions</div></Link>
      </div>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return <div className="rounded-lg bg-[var(--panel-2)] p-3"><div className="text-xs text-[var(--muted)]">{label}</div><div className="font-semibold">{value}</div></div>
}

export function Courses() {
  const p = useProgress()
  const params = new URLSearchParams(window.location.search)
  const certFilter = params.get('cert') as CertId | null
  const lessons = ALL_LESSONS.filter((l) => !certFilter || l.cert === certFilter)
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="mb-1 text-2xl font-bold">Learning Courses</h1>
      <p className="mb-4 text-sm text-[var(--muted)]">Lessons generated from verified question explanations — every official objective is covered by practice clusters.</p>
      <div className="space-y-2">
        {lessons.map((l) => {
          const done = !!p.completedLessons[l.id]
          return (
            <Link key={l.id} to={`/courses/${l.id}`} className="flex items-center gap-3 rounded-lg border bg-[var(--panel)] p-3 hover:bg-[var(--panel-2)]">
              <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${done ? 'bg-emerald-500 text-white' : 'border'}`}>{done ? '✓' : ''}</span>
              <div className="flex-1">
                <div className="text-sm font-medium">{l.title}</div>
                <div className="text-xs text-[var(--muted)]">{l.estMinutes} min · objectives {l.objectiveIds.join(', ')}</div>
              </div>
              <span className={`text-xs ${CERT_COLOR[l.cert]}`}>{l.cert.toUpperCase()}</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export function LessonView() {
  const { id } = useParams()
  const lesson = ALL_LESSONS.find((l) => l.id === id)
  const p = useProgress()
  if (!lesson) return <div>Lesson not found.</div>
  const done = !!p.completedLessons[lesson.id]
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className={`text-xs font-semibold ${CERT_COLOR[lesson.cert]}`}>{lesson.cert.toUpperCase()} · {lesson.domainId}</div>
          <h1 className="text-2xl font-bold">{lesson.title}</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">{lesson.summary}</p>
        </div>
        <button
          onClick={() => mutate((s) => { s.completedLessons[lesson.id] = !done })}
          className={`shrink-0 rounded-lg px-3 py-1.5 text-sm font-semibold ${done ? 'border' : 'bg-emerald-600 text-white'}`}
        >{done ? 'Completed ✓' : 'Mark complete'}</button>
      </div>
      {lesson.sections.map((s, i) => (
        <section key={i} className="rounded-xl border bg-[var(--panel)] p-4">
          <h2 className="mb-2 font-semibold">{s.heading}</h2>
          <div className="whitespace-pre-line text-sm leading-relaxed text-[var(--ink)]/90">{s.body}</div>
        </section>
      ))}
      {lesson.terminology.length > 0 && (
        <section className="rounded-xl border bg-[var(--panel)] p-4">
          <h2 className="mb-2 font-semibold">Terminology</h2>
          <dl className="grid gap-2 sm:grid-cols-2">
            {lesson.terminology.map((t) => <div key={t.term}><dt className="text-sm font-medium">{t.term}</dt><dd className="text-xs text-[var(--muted)]">{t.def}</dd></div>)}
          </dl>
        </section>
      )}
      {lesson.comparisons && lesson.comparisons.length > 0 && (
        <section className="rounded-xl border bg-[var(--panel)] p-4">
          <h2 className="mb-2 font-semibold">Comparisons</h2>
          {lesson.comparisons.map((c, i) => <div key={i} className="text-sm"><b>{c.a}</b> vs <b>{c.b}</b> — {c.point}</div>)}
        </section>
      )}
      {lesson.traps.length > 0 && (
        <section className="rounded-xl border border-amber-500/40 bg-[var(--panel)] p-4">
          <h2 className="mb-2 font-semibold text-amber-500">Exam traps</h2>
          <ul className="list-inside list-disc text-sm">{lesson.traps.map((t, i) => <li key={i}>{t}</li>)}</ul>
        </section>
      )}
      {lesson.references.length > 0 && (
        <section className="rounded-xl border bg-[var(--panel)] p-4">
          <h2 className="mb-2 font-semibold">References</h2>
          <ul className="text-sm">{lesson.references.map((r, i) => <li key={i}><a className="text-az-400 underline" href={r.url} target="_blank" rel="noreferrer">{r.label} ↗</a></li>)}</ul>
        </section>
      )}
    </div>
  )
}
