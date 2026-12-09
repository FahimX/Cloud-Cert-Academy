import type { ExamInfo } from '../../types/content'

export const AZURE_EXAM: ExamInfo = {
  cert: 'azure',
  code: 'AI-200',
  title: 'Developing AI Cloud Solutions on Azure',
  credential: 'Microsoft Certified: Azure AI Cloud Developer Associate',
  level: 'Intermediate (Associate)',
  durationMin: 120,
  questionCount: 50, // midpoint of Microsoft's unpublished 40–60 range
  questionRange: 'Microsoft does not publish a question count; portfolio range is 40–60. Mocks use 50 questions.',
  passingScore: 700,
  scaleMax: 1000,
  formats: ['Multiple choice', 'Multiple response', 'Case studies', 'Interactive components (possible labs-style items; mocked as MCQ/multi here)'],
  officialUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-cloud-developer-associate/',
  studyGuideUrl: 'https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-200',
  verifiedAt: '2026-12-07',
  notes: [
    'Exam AI-200 launched in beta May 2026 and went GA July 2026; it replaces the retired AZ-200-era AZ-204 (Azure Developer Associate retired July 31, 2026).',
    '120 minutes, Pearson VUE proctored. Scaled score 700/1000 required to pass.',
    'Skill weightings: Containerized solutions 20–25%, AI data management services 25–30%, Connect & consume services 20–25%, Secure/monitor/troubleshoot 20–25%.',
    'Most questions cover GA features; Preview features may appear if commonly used.',
    'Candidate profile expects proficiency in Python, Azure SDKs, vector databases, messaging/eventing, monitoring, and containerized apps.',
  ],
}
