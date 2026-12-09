import type { Lesson } from '../types/content'
import { AWS_QUESTIONS } from './aws/questions'
import { AZURE_QUESTIONS } from './azure/questions'
import { AWS_DOMAINS } from './aws/objectives'
import { AZURE_DOMAINS } from './azure/objectives'
import { GLOSSARY } from './glossary'
import { COMPARISONS } from './comparisons'

// Generates structured lessons from verified question content.
// Each topic cluster becomes a lesson; explanations come from real question content.
function buildLessons(questions: typeof AWS_QUESTIONS, domains: typeof AWS_DOMAINS, cert: 'aws' | 'azure', prefix: string): Lesson[] {
  const byTopic = new Map<string, typeof questions>()
  for (const q of questions) {
    const key = `${q.domainId}|${q.topic}`
    if (!byTopic.has(key)) byTopic.set(key, [])
    byTopic.get(key)!.push(q)
  }
  let order = 0
  const lessons: Lesson[] = []
  for (const [key, qs] of byTopic) {
    const [domainId, topic] = key.split('|')
    const domain = domains.find((d) => d.id === domainId)
    const objectiveIds = [...new Set(qs.map((q) => q.objectiveId))]
    const refs = [...new Map(qs.map((q) => [q.source.url, q.source])).values()].slice(0, 3)
    const terms = GLOSSARY.filter((g) => g.certs.includes(cert) && qs.some((q) => (q.relatedConcepts ?? []).some((c) => g.term.toLowerCase().includes(c.toLowerCase()) || c.toLowerCase().includes(g.term.toLowerCase())))).slice(0, 6)
    const comparisons = COMPARISONS.filter((c) => c.cert === cert && c.domainId === domainId).slice(0, 2)
    lessons.push({
      id: `${prefix}-lesson-${order++}`,
      cert,
      domainId,
      objectiveIds,
      title: `${topic} — ${domain?.name ?? domainId}`,
      summary: `Study ${topic} for the ${cert === 'aws' ? 'AWS Cloud Practitioner (CLF-C02)' : 'Azure AI-200'} exam. ${qs.length} practice questions cover this topic.`,
      level: 'all',
      sections: [
        { heading: `What is ${topic}?`, body: qs.slice(0, 3).map((q) => q.explanation).join('\n\n') || 'Review the practice questions for this topic.' },
        { heading: 'Key concepts', body: [...new Set(qs.flatMap((q) => q.choiceNotes.slice(0, 2)))].slice(0, 8).join('\n\n') },
        { heading: 'Exam focus', body: `This topic maps to objective(s): ${objectiveIds.join(', ')}. Weight: ${domain?.weight ?? '?'}% of the exam. Practice the ${qs.length} questions in this cluster, then review mistakes.` },
      ],
      terminology: terms.map((t) => ({ term: t.term, def: t.simple })),
      realWorld: `Apply ${topic} in real cloud work: choose the right service for the workload, follow least-privilege security, and monitor with the appropriate tools.`,
      comparisons: comparisons.map((c) => ({ a: c.items[0]?.name ?? '', b: c.items[1]?.name ?? '', point: c.title })),
      traps: ['Watch for MOST/LEAST qualifiers in exam questions', 'Do not confuse similar services — know when each applies'],
      keyFacts: qs.filter((q) => q.priority === 'high').slice(0, 5).map((q) => q.explanation.slice(0, 140)),
      references: refs.map((r) => ({ label: r.label, url: r.url })),
      estMinutes: Math.min(30, 10 + qs.length * 2),
      order,
    })
  }
  return lessons
}

export const AWS_LESSONS: Lesson[] = buildLessons(AWS_QUESTIONS, AWS_DOMAINS, 'aws', 'aws')
export const AZURE_LESSONS: Lesson[] = buildLessons(AZURE_QUESTIONS, AZURE_DOMAINS as typeof AWS_DOMAINS, 'azure', 'az')
