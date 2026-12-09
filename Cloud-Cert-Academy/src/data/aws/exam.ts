import type { ExamInfo } from '../../types/content'

export const AWS_EXAM: ExamInfo = {
  cert: 'aws',
  code: 'CLF-C02',
  title: 'AWS Certified Cloud Practitioner',
  credential: 'AWS Certified Cloud Practitioner',
  level: 'Foundational',
  durationMin: 90,
  questionCount: 50, // scored questions in our mocks (real exam: 65 total, 50 scored + 15 unscored)
  questionRange: '65 questions total (50 scored + 15 unscored); mocks use 50 scored-style questions',
  passingScore: 700,
  scaleMax: 1000,
  formats: ['Multiple choice (one correct)', 'Multiple response (two or more correct)'],
  officialUrl: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
  studyGuideUrl: 'https://aws.amazon.com/certification/certified-cloud-practitioner/',
  verifiedAt: '2026-12-07',
  notes: [
    'Real exam: 65 questions in 90 minutes; 50 scored + 15 unscored. Results are a scaled score 100–1000; minimum passing 700.',
    'Compensatory scoring: you do not need to pass each domain separately, only the overall exam.',
    'Unanswered questions are scored as incorrect; there is no penalty for guessing.',
    'Domain weightings: Cloud Concepts 24%, Security & Compliance 30%, Cloud Technology & Services 34%, Billing/Pricing/Support 12%.',
  ],
}
