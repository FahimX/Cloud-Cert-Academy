import type { MockConfig } from '../../types/content'

// Mock configs — questionCount/timeLimit match verified exam format.
// unseenOnly configs reserve fresh questions for readiness exams.
const mk = (id: string, name: string, description: string, questionCount: number, timeLimitMin: number, opts: Partial<MockConfig> = {}): MockConfig =>
  ({ id, cert: 'aws', name, description, questionCount, timeLimitMin, ...opts })

export const AWS_MOCK_CONFIGS: MockConfig[] = [
  mk('aws-mock-01', 'Mock 1: Fundamentals', 'Beginner-weighted all-domain exam', 50, 90, { difficultyFilter: ['beginner', 'intermediate'], focus: 'Cloud Concepts, Security basics, Service models' }),
  mk('aws-mock-02', 'Mock 2: Core Knowledge', 'Core services across all domains', 50, 90, { difficultyFilter: ['beginner', 'intermediate', 'advanced'] }),
  mk('aws-mock-03', 'Mock 3: Intermediate', 'Intermediate-weighted comprehensive', 50, 90, { difficultyFilter: ['intermediate', 'advanced'] }),
  mk('aws-mock-04', 'Mock 4: Security Focus', 'Security & Compliance emphasis', 50, 90, { domainFilter: ['D2'], focus: 'IAM, encryption, security services' }),
  mk('aws-mock-05', 'Mock 5: Service Comparisons', 'Service selection and comparison focus', 50, 90, { focus: 'EC2 vs Lambda, S3 vs EBS, RDS vs DynamoDB' }),
  mk('aws-mock-06', 'Mock 6: Scenario-Based', 'Architecture and scenario questions', 50, 90, { difficultyFilter: ['advanced', 'exam'], focus: 'Scenario-based questions' }),
  mk('aws-mock-07', 'Mock 7: Advanced', 'Advanced difficulty emphasis', 50, 90, { difficultyFilter: ['advanced', 'exam'] }),
  mk('aws-mock-08', 'Mock 8: Difficult', 'Exam-level hardest questions', 50, 90, { difficultyFilter: ['exam', 'advanced'] }),
  mk('aws-mock-09', 'Mock 9: Comprehensive', 'Full-domain balanced exam', 50, 90, {}),
  mk('aws-mock-10', 'Mock 10: Readiness', 'High-priority question emphasis', 50, 90, { unseenOnly: true }),
  mk('aws-mock-11', 'Mock 11: Randomized A', 'Randomized comprehensive', 50, 90, { unseenOnly: true }),
  mk('aws-mock-12', 'Mock 12: Randomized B', 'Randomized comprehensive', 50, 90, { unseenOnly: true }),
  mk('aws-mock-13', 'Mock 13: Randomized C', 'Randomized comprehensive', 50, 90, { unseenOnly: true }),
  mk('aws-mock-14', 'Mock 14: Randomized D', 'Randomized comprehensive', 50, 90, { unseenOnly: true }),
  mk('aws-mock-15', 'Mock 15: Randomized E', 'Randomized comprehensive', 50, 90, { unseenOnly: true }),
  mk('aws-mock-d1', 'Domain: Cloud Concepts', 'Domain 1 focused (24% of exam)', 25, 30, { domainFilter: ['D1'] }),
  mk('aws-mock-d2', 'Domain: Security & Compliance', 'Domain 2 focused (30% of exam)', 30, 40, { domainFilter: ['D2'] }),
  mk('aws-mock-d3', 'Domain: Tech & Services', 'Domain 3 focused (34% of exam)', 35, 45, { domainFilter: ['D3'] }),
  mk('aws-mock-d4', 'Domain: Billing & Support', 'Domain 4 focused (12% of exam)', 15, 20, { domainFilter: ['D4'] }),
  mk('aws-mock-quick', 'Quick Drill: 20', 'Short mixed practice exam', 20, 25, {}),
]
