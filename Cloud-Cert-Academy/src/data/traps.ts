import type { Trap } from '../types/content'

export const TRAPS: Trap[] = [
  { id: 'trap-aws-001', cert: 'aws', phrase: 'MOST cost-effective', meaning: 'Look for the cheapest option that still meets requirements — usually Spot for interruptible, Reserved/Savings Plans for steady', picks: [
    { condition: 'Interruptible workload', favors: 'Spot Instances' },
    { condition: 'Steady 24/7', favors: 'Reserved Instances or Savings Plans' },
    { condition: 'Unpredictable', favors: 'On-Demand' },
  ], examples: ['Batch job → Spot', 'Web server 24/7 → Reserved'] },
  { id: 'trap-aws-002', cert: 'aws', phrase: 'LEAST operational overhead', meaning: 'Most managed service — Lambda (FaaS) > managed DB (RDS) > containers > EC2', picks: [
    { condition: 'Event-driven short tasks', favors: 'Lambda' },
    { condition: 'Database', favors: 'RDS/Aurora/DynamoDB' },
    { condition: 'Containers', favors: 'Fargate' },
  ], examples: ['Image processing → Lambda', 'Database → RDS'] },
  { id: 'trap-aws-003', cert: 'aws', phrase: 'MOST secure', meaning: 'Managed service with encryption + IAM + private networking', picks: [
    { condition: 'Data encryption', favors: 'KMS + encryption at rest' },
    { condition: 'Access control', favors: 'IAM least privilege + MFA' },
    { condition: 'Network isolation', favors: 'Private subnets + security groups' },
  ], examples: ['Secrets → Secrets Manager', 'Web app → WAF + Shield'] },
  { id: 'trap-aws-004', cert: 'aws', phrase: 'HIGH availability', meaning: 'Multiple AZs + auto-scaling + health checks', picks: [
    { condition: 'Compute', favors: 'Auto Scaling Groups across AZs' },
    { condition: 'Database', favors: 'RDS Multi-AZ' },
    { condition: 'Storage', favors: 'S3 (multi-AZ by default)' },
  ], examples: ['Web app → Multi-AZ ASG', 'Database → Multi-AZ RDS'] },
  { id: 'trap-aws-005', cert: 'aws', phrase: 'MINIMUM administrative effort', meaning: 'Most managed service — S3/DynamoDB/Lambda > RDS > EC2', picks: [
    { condition: 'Storage', favors: 'S3' },
    { condition: 'Database', favors: 'DynamoDB' },
    { condition: 'Compute', favors: 'Lambda' },
  ], examples: ['File storage → S3', 'Key-value DB → DynamoDB'] },
  { id: 'trap-aws-006', cert: 'aws', phrase: 'SERVERLESS', meaning: 'No server management — Lambda, Fargate, S3, DynamoDB, API Gateway', picks: [
    { condition: 'Functions', favors: 'Lambda' },
    { condition: 'Containers', favors: 'Fargate' },
    { condition: 'Storage/DB', favors: 'S3/DynamoDB' },
  ], examples: ['API endpoint → Lambda + API Gateway'] },
  { id: 'trap-aws-007', cert: 'aws', phrase: 'REAL-TIME processing', meaning: 'Streaming services — Kinesis, Lambda, DynamoDB', picks: [
    { condition: 'Data streams', favors: 'Kinesis' },
    { condition: 'Low latency', favors: 'DynamoDB' },
    { condition: 'Event processing', favors: 'Lambda + EventBridge' },
  ], examples: ['IoT data → Kinesis', 'Live updates → DynamoDB Streams'] },
  { id: 'trap-aws-008', cert: 'aws', phrase: 'LONG-TERM storage', meaning: 'Archive classes — Glacier Deep Archive < Glacier Flexible < Glacier Instant < Standard-IA', picks: [
    { condition: 'Rarely accessed, slow retrieval OK', favors: 'Glacier Deep Archive' },
    { condition: 'Archive but fast retrieval', favors: 'Glacier Instant Retrieval' },
    { condition: 'Infrequent access', favors: 'Standard-IA' },
  ], examples: ['Compliance archives → Deep Archive', 'Audit logs → Glacier Instant'] },
  { id: 'trap-aws-009', cert: 'aws', phrase: 'LEAST privilege', meaning: 'Minimum permissions — IAM policies, roles, security groups', picks: [
    { condition: 'Access control', favors: 'IAM least privilege' },
    { condition: 'Network', favors: 'Security groups' },
    { condition: 'Temporary access', favors: 'IAM roles' },
  ], examples: ['App access → IAM role', 'DB access → Security group'] },
  { id: 'trap-aws-010', cert: 'aws', phrase: 'FULLY managed', meaning: 'Provider handles everything — S3, DynamoDB, Lambda, RDS', picks: [
    { condition: 'Database', favors: 'RDS/Aurora/DynamoDB' },
    { condition: 'Compute', favors: 'Lambda' },
    { condition: 'Storage', favors: 'S3' },
  ], examples: ['Database → RDS', 'Functions → Lambda'] },
  { id: 'trap-azure-001', cert: 'azure', phrase: 'MOST cost-effective', meaning: 'Serverless/consumption where possible — Functions Consumption, Container Apps scale-to-zero, Cosmos DB serverless', picks: [
    { condition: 'Sporadic functions', favors: 'Consumption plan' },
    { condition: 'Containers', favors: 'Container Apps scale-to-zero' },
    { condition: 'Variable DB', favors: 'Cosmos DB serverless' },
  ], examples: ['API → Functions Consumption', 'Microservices → Container Apps'] },
  { id: 'trap-azure-002', cert: 'azure', phrase: 'LEAST operational overhead', meaning: 'Serverless services — Functions, Container Apps, Cosmos DB serverless, Event Grid', picks: [
    { condition: 'Functions', favors: 'Azure Functions' },
    { condition: 'Containers', favors: 'Container Apps' },
    { condition: 'Database', favors: 'Cosmos DB serverless' },
  ], examples: ['Event processing → Functions', 'Microservices → Container Apps'] },
  { id: 'trap-azure-003', cert: 'azure', phrase: 'MOST secure', meaning: 'Managed identity + Key Vault + private endpoints + RBAC', picks: [
    { condition: 'Secrets', favors: 'Key Vault + managed identity' },
    { condition: 'Config', favors: 'App Configuration + Key Vault references' },
    { condition: 'Network', favors: 'Private endpoints' },
  ], examples: ['DB password → Key Vault', 'App auth → Managed identity'] },
  { id: 'trap-azure-004', cert: 'azure', phrase: 'LOWEST latency', meaning: 'Pre-warmed instances + co-located resources — Functions Premium, Redis cache, Cosmos DB local region', picks: [
    { condition: 'Functions', favors: 'Premium plan (no cold start)' },
    { condition: 'Data access', favors: 'Redis cache' },
    { condition: 'Database', favors: 'Cosmos DB same region' },
  ], examples: ['API latency → Premium Functions', 'Session data → Redis'] },
  { id: 'trap-azure-005', cert: 'azure', phrase: 'EVENT-DRIVEN', meaning: 'Event Grid for routing, Service Bus for guaranteed delivery, Functions for processing', picks: [
    { condition: 'Event routing', favors: 'Event Grid' },
    { condition: 'Reliable messaging', favors: 'Service Bus' },
    { condition: 'Processing', favors: 'Azure Functions' },
  ], examples: ['Blob upload → Event Grid → Function'] },
  { id: 'trap-azure-006', cert: 'azure', phrase: 'VECTOR SEARCH', meaning: 'Cosmos DB native, PostgreSQL pgvector, Redis Stack', picks: [
    { condition: 'Global + serverless', favors: 'Cosmos DB' },
    { condition: 'Relational + filters', favors: 'PostgreSQL pgvector' },
    { condition: 'Sub-ms cache', favors: 'Redis Stack' },
  ], examples: ['Embeddings → Cosmos DB', 'RAG → pgvector'] },
]
