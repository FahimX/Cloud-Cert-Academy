import type { MockConfig } from '../../types/content'

const mk = (id: string, name: string, description: string, questionCount: number, timeLimitMin: number, opts: Partial<MockConfig> = {}): MockConfig =>
  ({ id, cert: 'azure', name, description, questionCount, timeLimitMin, ...opts })

export const AZURE_MOCK_CONFIGS: MockConfig[] = [
  mk('az-mock-01', 'Mock 1: Fundamentals', 'Beginner-weighted all-domain exam', 45, 120, { difficultyFilter: ['beginner', 'intermediate'] }),
  mk('az-mock-02', 'Mock 2: Core Knowledge', 'Core services across all domains', 45, 120, {}),
  mk('az-mock-03', 'Mock 3: Intermediate', 'Intermediate-weighted comprehensive', 45, 120, { difficultyFilter: ['intermediate', 'advanced'] }),
  mk('az-mock-04', 'Mock 4: Containers Focus', 'Containerized solutions emphasis', 40, 90, { domainFilter: ['AZ-D1'] }),
  mk('az-mock-05', 'Mock 5: Data Services Focus', 'Cosmos DB, PostgreSQL, Redis emphasis', 40, 100, { domainFilter: ['AZ-D2'] }),
  mk('az-mock-06', 'Mock 6: Messaging Focus', 'Service Bus, Event Grid, Functions emphasis', 40, 90, { domainFilter: ['AZ-D3'] }),
  mk('az-mock-07', 'Mock 7: Security & Monitoring', 'Key Vault, App Config, OTel, KQL emphasis', 40, 90, { domainFilter: ['AZ-D4'] }),
  mk('az-mock-08', 'Mock 8: Advanced', 'Advanced difficulty emphasis', 45, 120, { difficultyFilter: ['advanced', 'exam'] }),
  mk('az-mock-09', 'Mock 9: Difficult', 'Exam-level hardest questions', 45, 120, { difficultyFilter: ['exam', 'advanced'] }),
  mk('az-mock-10', 'Mock 10: Comprehensive', 'Full-domain balanced exam', 45, 120, {}),
  mk('az-mock-11', 'Mock 11: Randomized A', 'Randomized comprehensive', 45, 120, { unseenOnly: true }),
  mk('az-mock-12', 'Mock 12: Randomized B', 'Randomized comprehensive', 45, 120, { unseenOnly: true }),
  mk('az-mock-13', 'Mock 13: Randomized C', 'Randomized comprehensive', 45, 120, { unseenOnly: true }),
  mk('az-mock-14', 'Mock 14: Randomized D', 'Randomized comprehensive', 45, 120, { unseenOnly: true }),
  mk('az-mock-15', 'Mock 15: Randomized E', 'Randomized comprehensive', 45, 120, { unseenOnly: true }),
  mk('az-mock-d1', 'Domain: Containerized Solutions', 'Domain 1 focused (~20-25%)', 25, 60, { domainFilter: ['AZ-D1'] }),
  mk('az-mock-d2', 'Domain: AI Data Services', 'Domain 2 focused (~25-30%)', 30, 70, { domainFilter: ['AZ-D2'] }),
  mk('az-mock-d3', 'Domain: Connect & Consume', 'Domain 3 focused (~20-25%)', 25, 60, { domainFilter: ['AZ-D3'] }),
  mk('az-mock-d4', 'Domain: Secure & Monitor', 'Domain 4 focused (~20-25%)', 30, 70, { domainFilter: ['AZ-D4'] }),
  mk('az-mock-quick', 'Quick Drill: 20', 'Short mixed practice exam', 20, 45, {}),
]
